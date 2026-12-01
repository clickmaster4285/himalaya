import mongoose from "mongoose";
import { createId } from "@paralleldrive/cuid2";

const UserSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["SUPERADMIN", "BOOKING_MANAGER", "USER"],
      default: "USER",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "User" },
);

const BookingSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    reference: { type: String, required: true, unique: true },
    experienceType: { type: String, required: true },
    packageName: { type: String, required: true },
    bookingDate: { type: Date, required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"],
      default: "PENDING",
    },
    notes: { type: String, default: null },
    userId: { type: String, default: null, index: true },
    // Soft delete: false for every booking, true once an admin deletes it.
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date, default: null, index: true },
    deletedBy: { type: String, default: null },
    /** Villa stay flow — optional for legacy / non-stay bookings */
    villaSlug: { type: String, default: null },
    checkOutDate: { type: Date, default: null },
    adults: { type: Number, default: null },
    children: { type: Number, default: null },
    guestPhone: { type: String, default: null },
    guestFirstName: { type: String, default: null },
    guestLastName: { type: String, default: null },
    guestContactEmail: { type: String, default: null },
    guestDocumentNumber: { type: String, default: null },
    expectedArrivalTime: { type: String, default: null },
    guestAddress: { type: String, default: null },
    guestAddress2: { type: String, default: null },
    guestCity: { type: String, default: null },
    guestRegion: { type: String, default: null },
    guestPostalCode: { type: String, default: null },
    guestCountry: { type: String, default: null },
    specialRequests: { type: String, default: null },
    roomsBooked: { type: Number, default: 1 },
    termsAccepted: { type: Boolean, default: false },
    termsAcceptedAt: { type: Date, default: null },
    paymentMethod: { type: String, default: null },
    /** Extra items the guest requested outside the package (record visible to staff). */
    extras: {
      type: [
        new mongoose.Schema(
          {
            title: { type: String, required: true, trim: true },
            quantity: { type: Number, default: 1 },
            amount: { type: Number, default: 0 },
            notes: { type: String, default: null },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    /** Optional free-text summary for extra/outside requests. */
    extrasNote: { type: String, default: null },
  },
  { timestamps: true, collection: "Booking" },
);

BookingSchema.index({ status: 1 });

const VillaSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    image: { type: String, required: true },
    gallery: { type: [String], default: [] },
    bedrooms: { type: Number, required: true },
    guests: { type: Number, required: true },
    size: { type: String, required: true },
    highlights: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    content: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "Villa" },
);

VillaSchema.index({ published: 1 });
VillaSchema.index({ category: 1 });

const PackageSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    name: { type: String, required: true, trim: true },
    experienceType: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    priceLabel: { type: String, default: null },
    active: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "Package" },
);

PackageSchema.index({ active: 1 });
PackageSchema.index({ experienceType: 1 });

const ExpenseSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    bookingId: { type: String, required: true, index: true },
    customerUserId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    quantity: { type: Number, default: 1 },
    amount: { type: Number, required: true },
    notes: { type: String, default: null },
    createdByUserId: { type: String, required: true, index: true },
  },
  { timestamps: true, collection: "Expense" },
);

ExpenseSchema.index({ createdAt: -1 });

const InquirySchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, default: "", lowercase: true, trim: true },
    phone: { type: String, default: null },
    checkInDate: { type: String, default: null },
    checkOutDate: { type: String, default: null },
    numberOfGuests: { type: String, default: null },
    message: { type: String, default: null },
    source: { type: String, default: "hotels-in-bhurban" },
    status: {
      type: String,
      enum: ["pending", "contacted", "interested", "booked", "closed"],
      default: "pending",
      trim: true,
      lowercase: true,
    },
    // Soft delete: false for every inquiry, true once an admin deletes it.
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date, default: null, index: true },
    deletedBy: { type: String, default: null },
  },
  { timestamps: true, collection: "Inquiry" },
);

InquirySchema.index({ createdAt: -1 });
InquirySchema.index({ email: 1 });




const ActivitySchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => createId() },

    userId: {
      type: String,
      default: null,
      index: true,
    },

   sessionId: {
      type: String,
      default: null,
      index: true,
    },

    
    eventType: {
      type: String,
      required: true,
      index: true,
    },

    page: String,

    elementId: String,

    elementText: String,

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    ipAddress: String,

    userAgent: String,
  },
  {
    timestamps: true, collection: "Activity",
  }
);

ActivitySchema.index({ createdAt: -1 });

export const ActivityM = mongoose.models.Activity ||  mongoose.model("Activity", ActivitySchema);
export const UserM = mongoose.models.User || mongoose.model("User", UserSchema);
export const BookingM = mongoose.models.Booking || mongoose.model("Booking", BookingSchema);
export const VillaM = mongoose.models.Villa || mongoose.model("Villa", VillaSchema);
export const PackageM = mongoose.models.Package || mongoose.model("Package", PackageSchema);
export const ExpenseM = mongoose.models.Expense || mongoose.model("Expense", ExpenseSchema);
export const InquiryM = mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);
