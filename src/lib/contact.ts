export const CONTACT_EMAIL = "ranjinic@gmail.com";

/** Customer phone (tap-to-call uses this exact dial string). */
export const CONTACT_PHONE = "1234567890";
export const CONTACT_PHONE_HREF = `tel:${CONTACT_PHONE}`;

export const CONTACT_INSTAGRAM_URL =
  "https://www.instagram.com/gv_fancy_world?igsh=MWJnNngyeHZ4ZzM4eg==";

/** Physical store — lines shown in footer. */
export const STORE_ADDRESS_LINES = [
  "GV Fancy world, opposite Pavoorchatram bus stand",
  "Pavoorchatram, Tenkasi — 627808",
  "Tamil Nadu",
] as const;

export const STORE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "GV Fancy world, Pavoorchatram bus stand opposite, Pavoorchatram, Tenkasi 627808 Tamil Nadu"
  );
