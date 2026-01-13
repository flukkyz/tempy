// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@nuxt/eslint",
    "@nuxt/ui",
    "@pinia/nuxt",
    "@nuxtjs/google-fonts",
    "@nuxtjs/i18n",
    "dayjs-nuxt",
  ],
  css: ["~/assets/css/main.css"],
  pinia: {
    storesDirs: ["./app/stores/**"],
  },
  googleFonts: {
    families: {
      Sarabun: true,
      Prompt: true,
    },
  },
  i18n: {
    defaultLocale: "th",
    locales: [
      {
        code: "en",
        countryCode: "us",
        name: "English",
        subName: "อังกฤษ",
        iso: "en-US",
        file: "en.json",
      },
      {
        code: "th",
        countryCode: "th",
        name: "ไทย",
        subName: "Thai",
        iso: "th-TH",
        file: "th.json",
      },
    ],
  },
  dayjs: {
    locales: ["en", "th"],
    defaultLocale: "en",
    defaultTimezone: "Asia/Bangkok",
    plugins: [
      "utc",
      "timezone",
      "buddhistEra",
      "localeData",
      "relativeTime",
      "duration",
      "isSameOrBefore",
      "isSameOrAfter",
    ],
  },
});
