import { createHash } from "crypto";

// Session token derived from the configured password. A visitor can't forge a
// valid cookie without knowing the password, since they can't reproduce this
// hash. (Credentials themselves are only ever compared server-side.)
export function sessionToken(password: string) {
  return createHash("sha256").update(`${password}:nucleus.v1`).digest("hex");
}

export const SESSION_COOKIE = "nucleus_session";
