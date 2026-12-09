import { hashPassword } from "../utils/password";
import {
  getSuperadminEmail,
  getSuperadminName,
  getSuperadminPassword,
  getBookingManagerSeed,
} from "./env";
import { upsertStaffUser } from "../services/user.service";
import { BookingM, InquiryM, VillaM } from "../models/schemas";
import { STATIC_VILLAS, RETIRED_VILLA_SLUGS } from "../data/static-villas";

let bootstrapPromise: Promise<void> | null = null;

async function runBootstrap() {
  const saHash = await hashPassword(getSuperadminPassword());
  await upsertStaffUser({
    fullName: getSuperadminName(),
    email: getSuperadminEmail(),
    passwordHash: saHash,
    role: "SUPERADMIN",
  });

  const mgr = getBookingManagerSeed();
  const mgrHash = await hashPassword(mgr.password);
  await upsertStaffUser({
    fullName: mgr.name,
    email: mgr.email,
    passwordHash: mgrHash,
    role: "BOOKING_MANAGER",
  });

  // Bookings and inquiries created before the isDeleted field existed: deleted
  // ones (deletedAt set) get true, all others false. Only touches documents
  // without the field.
  for (const [name, Model] of [["Booking", BookingM], ["Inquiry", InquiryM]] as const) {
    try {
      await Model.updateMany({ isDeleted: { $exists: false }, deletedAt: { $ne: null } }, { $set: { isDeleted: true } });
      await Model.updateMany({ isDeleted: { $exists: false } }, { $set: { isDeleted: false } });
    } catch (err) {
      console.warn(`[bootstrap] ${name} isDeleted backfill skipped:`, err);
    }
  }

  try {
    for (const v of STATIC_VILLAS) {
      await VillaM.findOneAndUpdate(
        { slug: v.slug },
        {
          $set: {
            title: v.title,
            category: v.category,
            description: v.description,
            price: v.price,
            image: v.image,
            gallery: v.gallery ?? [],
            bedrooms: v.bedrooms,
            guests: v.guests,
            size: v.size,
            highlights: v.highlights,
            amenities: v.amenities,
            content: v.content,
            published: true,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      );
    }
  } catch (err) {
    console.warn("[bootstrap] Villa catalog sync skipped:", err);
  }

  try {
    await VillaM.updateMany({ slug: { $in: RETIRED_VILLA_SLUGS }, published: true }, { $set: { published: false } });
  } catch (err) {
    console.warn("[bootstrap] Retired villa unpublish skipped:", err);
  }
}

export function ensureMongoBootstrap(): Promise<void> {
  if (!bootstrapPromise) {
    bootstrapPromise = runBootstrap().catch((err) => {
      bootstrapPromise = null;
      throw err;
    });
  }
  return bootstrapPromise;
}
