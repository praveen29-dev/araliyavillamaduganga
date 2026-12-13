import Link from "next/link";
import { notFound } from "next/navigation";
import { query } from "@/lib/db";
import { TripForm } from "@/components/trip-form";
import { createTrip, updateTrip } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditTripPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tourResult = await query<{
    id: string;
    title: string;
    status: "UPCOMING" | "ARCHIVED";
    durationLabel: string;
    heroImageUrl: string | null;
    introText: string;
    basePrice: string;
    singleSupplement: string | null;
    mandatoryInsurance: string | null;
    optionalInsurance: string | null;
    depositLabel: string | null;
    balanceDeadline: string | null;
    included: string;
    excluded: string;
    cancellationPolicy: string | null;
    programPdfUrl: string | null;
    contactStaff: string | null;
  }>(
    `SELECT * FROM "tours" WHERE "id" = $1 LIMIT 1`,
    [id]
  );
  const tour = tourResult.rows[0];

  if (!tour) notFound();

  const daysResult = await query<{ dayHeading: string; description: string }>(
    `SELECT "dayHeading", "description"
     FROM "tour_days"
     WHERE "tourId" = $1
     ORDER BY "order" ASC`,
    [id]
  );

  const initial = {
    title: tour.title,
    status: tour.status,
    durationLabel: tour.durationLabel,
    heroImageUrl: tour.heroImageUrl,
    introText: tour.introText,
    basePrice: String(tour.basePrice),
    singleSupplement: tour.singleSupplement != null ? String(tour.singleSupplement) : null,
    mandatoryInsurance: tour.mandatoryInsurance,
    optionalInsurance: tour.optionalInsurance,
    depositLabel: tour.depositLabel,
    balanceDeadline: tour.balanceDeadline,
    included: tour.included,
    excluded: tour.excluded,
    cancellationPolicy: tour.cancellationPolicy,
    programPdfUrl: tour.programPdfUrl,
    contactStaff: tour.contactStaff,
    days: daysResult.rows.map((d) => ({
      dayHeading: d.dayHeading,
      description: d.description,
    })),
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard/trips"
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
        >
          ← Trips
        </Link>
        <h1 className="text-2xl font-bold text-zinc-900">Edit: {tour.title}</h1>
      </div>
      <TripForm
        mode="edit"
        tourId={id}
        initial={initial}
        createAction={createTrip}
        updateAction={updateTrip}
      />
    </div>
  );
}
