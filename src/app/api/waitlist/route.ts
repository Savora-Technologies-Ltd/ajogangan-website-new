import { receive } from "@/lib/submissions";
import { validateWaitlist } from "@/lib/waitlist";

export const POST = (request: Request) => receive(request, "waitlist", validateWaitlist);
