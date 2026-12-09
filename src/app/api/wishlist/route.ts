import { forwardGetWithToken } from "@/lib/api/server-api-with-token";
import { WISHLIST_PATH } from "@/lib/api/wishlist";

// The heart on product cards and the header badge read the wishlist in the
// browser. The browser can't read the login token, so they ask this route.
export function GET() {
  return forwardGetWithToken(WISHLIST_PATH);
}
