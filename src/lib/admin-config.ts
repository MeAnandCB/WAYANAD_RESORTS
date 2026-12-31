// Shared (client + server) description of every admin-managed resource.
// The admin UI renders from this, and the API builds its validation from it — one source of truth.

export type Field = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "datetime" | "bool" | "tags" | "select" | "relation" | "image" | "list" | "password";
  required?: boolean;
  options?: { value: string; label: string }[];
  relation?: string; // resource key to load options from
  help?: string;
  sub?: Field[]; // for "list"
  half?: boolean;
  createOnly?: boolean;
};

export type ResourceConfig = {
  key: string;
  label: string;
  singular: string;
  permission: string;
  fields: Field[];
  columns: { name: string; label: string; format?: "date" | "inr" | "bool" | "badge" | "image" | "datetime" }[];
  canCreate?: boolean;
  canDelete?: boolean;
  searchable?: string[];
};

const opt = (...v: string[]) => v.map((x) => ({ value: x, label: x.charAt(0) + x.slice(1).toLowerCase().replace(/_/g, " ") }));

export const RESOURCES: Record<string, ResourceConfig> = {
  events: {
    key: "events", label: "Events", singular: "event", permission: "events:write", canCreate: true, canDelete: true,
    searchable: ["title", "slug"],
    columns: [
      { name: "coverImage", label: "", format: "image" }, { name: "title", label: "Event" },
      { name: "startDate", label: "Starts", format: "date" }, { name: "pricePerPerson", label: "Price", format: "inr" },
      { name: "bookedSlots", label: "Booked" }, { name: "status", label: "Status", format: "badge" },
    ],
    fields: [
      { name: "title", label: "Event name", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "text", help: "Leave blank to generate from the name", half: true },
      { name: "status", label: "Status", type: "select", required: true, options: opt("DRAFT", "PUBLISHED", "COMPLETED", "CANCELLED"), half: true },
      { name: "summary", label: "One-line summary", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "coverImage", label: "Cover image", type: "image", required: true },
      { name: "coverVideo", label: "Cover video (optional)", type: "image", help: "Upload or paste an MP4/WebM URL" },
      { name: "startDate", label: "Start date & time", type: "datetime", required: true, half: true },
      { name: "bookingDeadline", label: "Booking deadline", type: "datetime", half: true },
      { name: "durationDays", label: "Days", type: "number", required: true, half: true },
      { name: "durationNights", label: "Nights", type: "number", required: true, half: true },
      { name: "categoryId", label: "Category", type: "relation", relation: "categories", required: true, half: true },
      { name: "resortId", label: "Resort / location", type: "relation", relation: "resorts", required: true, half: true },
      { name: "pricePerPerson", label: "Price per participant (₹)", type: "number", required: true, half: true },
      { name: "maxParticipants", label: "Maximum participants", type: "number", required: true, half: true },
      { name: "difficulty", label: "Difficulty", type: "select", options: opt("EASY", "MODERATE", "CHALLENGING"), half: true },
      { name: "isFeatured", label: "Feature on homepage", type: "bool", half: true },
      { name: "isComingSoon", label: "Coming soon (hides date, price and booking)", type: "bool", half: true },
      { name: "activities", label: "Activities", type: "tags", help: "Press Enter after each" },
      { name: "amenities", label: "Amenities included", type: "tags" },
      { name: "accommodation", label: "Accommodation details", type: "textarea" },
      { name: "food", label: "Food & meals", type: "textarea" },
      { name: "schedule", label: "Schedule", type: "list", sub: [
        { name: "day", label: "Day", type: "text" }, { name: "time", label: "Time", type: "text" },
        { name: "title", label: "Title", type: "text" }, { name: "detail", label: "Detail", type: "text" } ] },
      { name: "faqs", label: "FAQs", type: "list", sub: [ { name: "q", label: "Question", type: "text" }, { name: "a", label: "Answer", type: "text" } ] },
    ],
  },
  resorts: {
    key: "resorts", label: "Resorts", singular: "resort", permission: "resorts:write", canCreate: true, canDelete: true,
    searchable: ["name", "location"],
    columns: [
      { name: "coverImage", label: "", format: "image" }, { name: "name", label: "Resort" }, { name: "location", label: "Location" },
      { name: "isFeatured", label: "Featured", format: "bool" }, { name: "isPublished", label: "Published", format: "bool" },
    ],
    fields: [
      { name: "name", label: "Resort name", type: "text", required: true, half: true },
      { name: "slug", label: "URL slug", type: "text", half: true },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "location", label: "Location (area, district)", type: "text", required: true, half: true },
      { name: "address", label: "Full address", type: "text", half: true },
      { name: "latitude", label: "Latitude", type: "number", half: true },
      { name: "longitude", label: "Longitude", type: "number", half: true },
      { name: "mapQuery", label: "Google Maps search text", type: "text", help: "e.g. “Vythiri Village Resort, Wayanad” — used if no coordinates" },
      { name: "coverImage", label: "Cover image", type: "image", required: true },
      { name: "amenities", label: "Amenities", type: "tags" },
      { name: "accommodations", label: "Accommodation options", type: "list", sub: [
        { name: "name", label: "Name", type: "text" }, { name: "description", label: "Description", type: "text" },
        { name: "sleeps", label: "Sleeps", type: "text" }, { name: "priceFrom", label: "From ₹ / night", type: "text" } ] },
      { name: "contactName", label: "Contact person", type: "text", half: true },
      { name: "contactPhone", label: "Contact phone", type: "text", half: true },
      { name: "contactEmail", label: "Contact email", type: "text", half: true },
      { name: "website", label: "Website", type: "text", half: true },
      { name: "isFeatured", label: "Feature on homepage", type: "bool", half: true },
      { name: "isPublished", label: "Published", type: "bool", half: true, help: "Only resorts with an APPROVED partnership can be published" },
    ],
  },
  categories: {
    key: "categories", label: "Categories", singular: "category", permission: "events:write", canCreate: true, canDelete: true,
    searchable: ["name"],
    columns: [{ name: "imageUrl", label: "", format: "image" }, { name: "name", label: "Category" }, { name: "tagline", label: "Tagline" }, { name: "sortOrder", label: "Order" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true }, { name: "slug", label: "Slug", type: "text", half: true },
      { name: "tagline", label: "Tagline", type: "text" }, { name: "imageUrl", label: "Image", type: "image" },
      { name: "sortOrder", label: "Sort order", type: "number", half: true },
    ],
  },
  partnerships: {
    key: "partnerships", label: "Partnerships", singular: "partnership", permission: "resorts:write", canCreate: true, canDelete: true,
    columns: [{ name: "resort.name", label: "Resort" }, { name: "status", label: "Status", format: "badge" }, { name: "agreementRef", label: "Agreement" }, { name: "validUntil", label: "Valid until", format: "date" }],
    fields: [
      { name: "resortId", label: "Resort", type: "relation", relation: "resorts", required: true, half: true },
      { name: "status", label: "Status", type: "select", required: true, options: opt("PENDING", "APPROVED", "SUSPENDED", "EXPIRED"), half: true },
      { name: "agreementRef", label: "Agreement reference", type: "text", half: true },
      { name: "documentUrl", label: "Permission document (URL / upload)", type: "image", half: true },
      { name: "validFrom", label: "Valid from", type: "datetime", half: true }, { name: "validUntil", label: "Valid until", type: "datetime", half: true },
      { name: "permissionNotes", label: "Permissions & notes", type: "textarea" },
    ],
  },
  media: {
    key: "media", label: "Gallery", singular: "media item", permission: "media:write", canCreate: true, canDelete: true,
    searchable: ["caption"],
    columns: [{ name: "url", label: "", format: "image" }, { name: "caption", label: "Caption" }, { name: "type", label: "Type", format: "badge" }, { name: "isCommunity", label: "Community", format: "bool" }, { name: "status", label: "Status", format: "badge" }],
    fields: [
      { name: "url", label: "Photo / video", type: "image", required: true },
      { name: "type", label: "Type", type: "select", required: true, options: opt("IMAGE", "VIDEO"), half: true },
      { name: "status", label: "Moderation", type: "select", required: true, options: opt("PENDING", "APPROVED", "REJECTED"), half: true },
      { name: "thumbnailUrl", label: "Video poster image", type: "image" },
      { name: "caption", label: "Caption", type: "text" },
      { name: "eventId", label: "Event", type: "relation", relation: "events", half: true }, { name: "resortId", label: "Resort", type: "relation", relation: "resorts", half: true },
      { name: "isCommunity", label: "Community gallery", type: "bool", half: true }, { name: "isHighlight", label: "Previous-event highlight / feature", type: "bool", half: true },
    ],
  },
  reviews: {
    key: "reviews", label: "Reviews", singular: "review", permission: "reviews:write", canCreate: false, canDelete: true,
    searchable: ["body", "title"],
    columns: [{ name: "user.name", label: "Guest" }, { name: "event.title", label: "Event" }, { name: "rating", label: "★" }, { name: "body", label: "Review" }, { name: "status", label: "Status", format: "badge" }],
    fields: [
      { name: "status", label: "Moderation", type: "select", required: true, options: opt("PENDING", "APPROVED", "REJECTED"), half: true },
      { name: "featured", label: "Feature as testimonial", type: "bool", half: true },
    ],
  },
  users: {
    key: "users", label: "Users", singular: "user", permission: "users:write", canCreate: true, canDelete: false,
    searchable: ["name", "email", "phone"],
    columns: [{ name: "name", label: "Name" }, { name: "email", label: "Email" }, { name: "role.label", label: "Role" }, { name: "isActive", label: "Active", format: "bool" }, { name: "createdAt", label: "Joined", format: "date" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true }, { name: "email", label: "Email", type: "text", required: true, half: true },
      { name: "phone", label: "Phone", type: "text", half: true },
      { name: "roleId", label: "Role", type: "relation", relation: "roles", required: true, half: true },
      { name: "password", label: "Password", type: "password", createOnly: true, required: true, help: "Min 10 characters" },
      { name: "isActive", label: "Account active", type: "bool" },
    ],
  },
  notifications: {
    key: "notifications", label: "Notifications", singular: "notification", permission: "notifications:write", canCreate: true, canDelete: true,
    columns: [{ name: "title", label: "Title" }, { name: "user.name", label: "To" }, { name: "createdAt", label: "Sent", format: "datetime" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true }, { name: "body", label: "Message", type: "textarea", required: true },
      { name: "userId", label: "Send to (blank = all users)", type: "relation", relation: "users" },
    ],
  },
};

export const CMS_KEYS: { key: string; label: string; fields: Field[] }[] = [
  { key: "home.hero", label: "Homepage hero", fields: [
    { name: "eyebrow", label: "Eyebrow", type: "text" }, { name: "headline", label: "Headline", type: "text" }, { name: "sub", label: "Sub-headline", type: "textarea" },
    { name: "image", label: "Hero image", type: "image" }, { name: "video", label: "Hero video (optional)", type: "image" }, { name: "cta", label: "Button label", type: "text" } ] },
  { key: "about.story", label: "About page", fields: [
    { name: "headline", label: "Headline", type: "text" }, { name: "story", label: "Our story", type: "textarea" }, { name: "image", label: "Image", type: "image" },
    { name: "promise", label: "Partnership promise", type: "textarea" } ] },
  { key: "site.contact", label: "Contact details", fields: [
    { name: "email", label: "Email", type: "text" }, { name: "phone", label: "Phone", type: "text" }, { name: "whatsapp", label: "WhatsApp number (digits)", type: "text" },
    { name: "address", label: "Address", type: "textarea" }, { name: "instagram", label: "Instagram handle", type: "text" } ] },
  { key: "site.instagram", label: "Instagram feed", fields: [
    { name: "posts", label: "Posts", type: "list", sub: [ { name: "image", label: "Image URL", type: "text" }, { name: "link", label: "Post link", type: "text" } ] } ] },
  { key: "site.policy", label: "Cancellation policy", fields: [ { name: "text", label: "Policy text", type: "textarea" } ] },
];
