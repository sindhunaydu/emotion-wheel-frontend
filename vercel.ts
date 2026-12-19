// Enable only after the new hostname has a valid TLS certificate.
const ready = process.env.SUBDOMAINS_READY === "true";

export const config = {
  redirects: ready
    ? [
        {
          source: "/:path(.*)",
          has: [{ type: "host", value: { inc: ["whatfeeling.com", "www.whatfeeling.com"] } }],
          destination: "https://whatfeeling.theeasilybored.com/:path",
          permanent: true,
        },
      ]
    : [],
};
