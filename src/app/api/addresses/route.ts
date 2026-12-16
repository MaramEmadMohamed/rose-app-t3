import { ADDRESSES_PATH } from "@/lib/api/addresses";
import { forwardGetWithToken } from "@/lib/api/server-api-with-token";

// The browser can't read the login token, so the addresses list asks this
// route, and the route calls the backend with the token on the server.
export function GET() {
  return forwardGetWithToken(ADDRESSES_PATH);
}
