"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db, query } from "@/lib/db";
import { saveTourFile } from "@/lib/upload";

const STAFF_OPTIONS = ["Eleonora", "Sisira", "Romeo"];

function parseDecimal(value: string | null): number | null {
  if (value == null || value === "") return null;
  const n = Number(String(value).replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function parseDaysJson(value: string | null): { dayHeading: string; description: string }[] {
  if (!value) return [];
  try {
    const arr = JSON.parse(value) as unknown;
    if (!Array.isArray(arr)) return [];
    return arr
      .filter(
        (d): d is { dayHeading?: string; description?: string } =>
          d != null && typeof d === "object"
      )
      .map((d) => ({
        dayHeading: String(d.dayHeading ?? "").trim(),
        description: String(d.description ?? "").trim(),
      }))
      .filter((d) => d.dayHeading || d.description);
  } catch {
    return [];
  }
}

function getStaffFromFormData(formData: FormData): string | null {
  const selected: string[] = [];
  for (const name of STAFF_OPTIONS) {
    if (formData.get(`contact_${name}`) === "on") selected.push(name);
  }
  return selected.length > 0 ? selected.join(",") : null;
}

/** No-op for create page so we can pass a server action reference. */
export async function noopUpdateTrip(
  _tourId: string,
  _formData: FormData
): Promise<{ error?: string }> {
  return { error: "Use the edit page to update a trip." };
}

export async function createTrip(formData: FormData) {
  const title = (formData.get("title") as string)?.trim();
  const durationLabel = (formData.get("durationLabel") as string)?.trim();
  const introText = (formData.get("introText") as string)?.trim() || "";
  const included = (formData.get("included") as string)?.trim() || "";
  const excluded = (formData.get("excluded") as string)?.trim() || "";

  if (!title || !durationLabel) {
    return { error: "Title and duration are required." };
  }

  const basePrice = parseDecimal(formData.get("basePrice") as string);
  if (basePrice == null || basePrice < 0) {
    return { error: "Base price is required and must be a number." };
  }

  let heroImageUrl: string | null = null;
  const heroFile = formData.get("heroImage") as File | null;
  if (heroFile?.size && heroFile.size > 0) {
    heroImageUrl = await saveTourFile(heroFile, "hero");
  }

  let programPdfUrl: string | null = null;
  const pdfFile = formData.get("programPdf") as File | null;
  if (pdfFile?.size && pdfFile.size > 0) {
    programPdfUrl = await saveTourFile(pdfFile, "program");
  }

  const status = (formData.get("status") as string) === "ARCHIVED" ? "ARCHIVED" : "UPCOMING";
  const daysData = parseDaysJson(formData.get("days") as string | null);
  const singleSupplement = parseDecimal(formData.get("singleSupplement") as string);

  const tourId = randomUUID();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `INSERT INTO "tours" (
        "id", "title", "status", "durationLabel", "heroImageUrl", "introText", "basePrice", "singleSupplement",
        "mandatoryInsurance", "optionalInsurance", "depositLabel", "balanceDeadline", "included", "excluded",
        "cancellationPolicy", "programPdfUrl", "contactStaff", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7::numeric, $8::numeric, $9, $10, $11, $12, $13, $14, $15, $16, $17, NOW()
      )`,
      [
        tourId,
        title,
        status,
        durationLabel,
        heroImageUrl,
        introText,
        basePrice,
        singleSupplement,
        (formData.get("mandatoryInsurance") as string)?.trim() || null,
        (formData.get("optionalInsurance") as string)?.trim() || null,
        (formData.get("depositLabel") as string)?.trim() || null,
        (formData.get("balanceDeadline") as string)?.trim() || null,
        included,
        excluded,
        (formData.get("cancellationPolicy") as string)?.trim() || null,
        programPdfUrl,
        getStaffFromFormData(formData),
      ]
    );

    for (const [index, day] of daysData.entries()) {
      await client.query(
        `INSERT INTO "tour_days" ("id", "tourId", "order", "dayHeading", "description", "updatedAt")
         VALUES ($1, $2, $3, $4, $5, NOW())`,
        [randomUUID(), tourId, index + 1, day.dayHeading, day.description]
      );
    }

    await client.query("COMMIT");
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // ignore rollback errors
    }
    throw error;
  } finally {
    client.release();
  }

  revalidatePath("/dashboard/trips");
  redirect(`/dashboard/trips/${tourId}/edit`);
}

export async function updateTrip(tourId: string, formData: FormData) {
  const existingResult = await query<{ heroImageUrl: string | null; programPdfUrl: string | null }>(
    `SELECT "heroImageUrl", "programPdfUrl" FROM "tours" WHERE "id" = $1 LIMIT 1`,
    [tourId]
  );
  const existing = existingResult.rows[0];
  if (!existing) return { error: "Trip not found." };

  const title = (formData.get("title") as string)?.trim();
  const durationLabel = (formData.get("durationLabel") as string)?.trim();
  const introText = (formData.get("introText") as string)?.trim() || "";
  const included = (formData.get("included") as string)?.trim() || "";
  const excluded = (formData.get("excluded") as string)?.trim() || "";

  if (!title || !durationLabel) {
    return { error: "Title and duration are required." };
  }

  const basePrice = parseDecimal(formData.get("basePrice") as string);
  if (basePrice == null || basePrice < 0) {
    return { error: "Base price is required and must be a number." };
  }

  let heroImageUrl = existing.heroImageUrl;
  const heroFile = formData.get("heroImage") as File | null;
  if (heroFile?.size && heroFile.size > 0) {
    heroImageUrl = await saveTourFile(heroFile, "hero");
  }

  let programPdfUrl = existing.programPdfUrl;
  const pdfFile = formData.get("programPdf") as File | null;
  if (pdfFile?.size && pdfFile.size > 0) {
    programPdfUrl = await saveTourFile(pdfFile, "program");
  }

  const status = (formData.get("status") as string) === "ARCHIVED" ? "ARCHIVED" : "UPCOMING";
  const daysData = parseDaysJson(formData.get("days") as string | null);
  const singleSupplement = parseDecimal(formData.get("singleSupplement") as string);

  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      `UPDATE "tours" SET
        "title" = $2,
        "status" = $3,
        "durationLabel" = $4,
        "heroImageUrl" = $5,
        "introText" = $6,
        "basePrice" = $7::numeric,
        "singleSupplement" = $8::numeric,
        "mandatoryInsurance" = $9,
        "optionalInsurance" = $10,
        "depositLabel" = $11,
        "balanceDeadline" = $12,
        "included" = $13,
        "excluded" = $14,
        "cancellationPolicy" = $15,
        "programPdfUrl" = $16,
        "contactStaff" = $17,
        "updatedAt" = NOW()
       WHERE "id" = $1`,
      [
        tourId,
        title,
        status,
        durationLabel,
        heroImageUrl,
        introText,
        basePrice,
        singleSupplement,
        (formData.get("mandatoryInsurance") as string)?.trim() || null,
        (formData.get("optionalInsurance") as string)?.trim() || null,
        (formData.get("depositLabel") as string)?.trim() || null,
        (formData.get("balanceDeadline") as string)?.trim() || null,
        included,
        excluded,
        (formData.get("cancellationPolicy") as string)?.trim() || null,
        programPdfUrl,
        getStaffFromFormData(formData),
      ]
    );

    await client.query(`DELETE FROM "tour_days" WHERE "tourId" = $1`, [tourId]);
    for (const [index, day] of daysData.entries()) {
      await client.query(
        `INSERT INTO "tour_days" ("id", "tourId", "order", "dayHeading", "description", "updatedAt")
         VALUES ($1, $2, $3, $4, $5, NOW())`,
        [randomUUID(), tourId, index + 1, day.dayHeading, day.description]
      );
    }
    await client.query("COMMIT");
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // ignore rollback errors
    }
    throw error;
  } finally {
    client.release();
  }

  revalidatePath("/dashboard/trips");
  revalidatePath(`/dashboard/trips/${tourId}/edit`);
  return { success: true };
}
