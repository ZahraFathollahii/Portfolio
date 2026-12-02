import localFont from "next/font/local";

export const inter = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

// Reuse Salam's IRANSans files for Persian while retaining Inter for Latin text.
export const iransans = localFont({
  src: [
    { path: "../assets/fonts/IRANSansWeb.woff2", weight: "400" },
    { path: "../assets/fonts/IRANSansWeb_Medium.woff2", weight: "500" },
    { path: "../assets/fonts/IRANSansWeb_Bold.woff2", weight: "700" },
  ],
  variable: "--font-iransans",
  display: "swap",
  // Load the weights used by the current page rather than preloading all three.
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200D, U+FB50-FDFF, U+FE70-FEFF",
    },
  ],
});
