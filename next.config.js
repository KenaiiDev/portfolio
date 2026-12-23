const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: true },
      { source: "/en/projects", destination: "/", permanent: true },
      { source: "/es/projects", destination: "/es", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Clacks-Overhead",
            value: "GNU Terry Pratchett",
          },
        ],
      },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
