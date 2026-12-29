import { storeFor } from "@/lib/platform";

/** Where the Download App button leads. Phones go to their store, everything else to the download section. */
export function GET(request: Request) {
  const location = storeFor(request.headers.get("user-agent") ?? "") ?? "/#download";
  return new Response(null, { status: 307, headers: { Location: location, Vary: "User-Agent", "Cache-Control": "no-store" } });
}
