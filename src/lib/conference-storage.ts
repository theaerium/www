import { getVercelOidcToken } from "@vercel/oidc";
import { IdentityPoolClient } from "google-auth-library";

// Only the production website can exchange its identity. It can read the
// calendar object and create requests, but cannot list or read submissions.
let client: IdentityPoolClient | undefined;
export function conferenceStorage() {
  const provider = process.env.CONFERENCE_WIF_PROVIDER;
  if (!provider) throw new Error("Missing conference workload identity");
  client ??= new IdentityPoolClient({
    audience: "//iam.googleapis.com/" + provider,
    subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
    token_url: "https://sts.googleapis.com/v1/token",
    subject_token_supplier: { getSubjectToken: () => getVercelOidcToken() },
    scopes: ["https://www.googleapis.com/auth/devstorage.read_write"],
  });
  return client;
}
