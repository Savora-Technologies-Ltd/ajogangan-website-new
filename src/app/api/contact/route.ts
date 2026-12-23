import { validateContact } from "@/lib/contact";
import { receive } from "@/lib/submissions";

export const POST = (request: Request) => receive(request, "contact", validateContact);
