import fs from "node:fs/promises";
import path from "node:path";

import { generateStyles } from "./generateStyles.ts";

export const generateStatichostHeaders = async () => {
  const headersFile = path.join(import.meta.dirname, "../public/_headers");
  const styles = await generateStyles();

  const contentSecurityPolicy = [
    `form-action 'none'`,
    `frame-ancestors 'none'`,
    `base-uri 'none'`,
    `default-src 'none'`,
    `img-src 'self'`,
    `manifest-src 'self'`,
    `style-src 'sha256-${styles.integity}'`,
  ].join("; ");

  await fs.writeFile(
    headersFile,
    `*
      Content-Security-Policy: ${contentSecurityPolicy}
      Cross-Origin-Embedder-Policy: require-corp
      Cross-Origin-Opener-Policy: same-origin
      Cross-Origin-Resource-Policy: same-origin
      Permissions-Policy: browsing-topics=(), conversion-measurement=(), interest-cohort=(), join-ad-interest-group=(), run-ad-auction=()
      Referrer-Policy: no-referrer
      Strict-Transport-Security: max-age=31536000; includeSubDomains
      X-Content-Type-Options: nosniff
      X-Frame-Options: DENY
    `,
  );

  return headersFile;
};
