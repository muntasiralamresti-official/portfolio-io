import Certificate from "@/lib/models/Certificate";
import { createCollectionHandlers } from "@/lib/crudHandler";

const handlers = createCollectionHandlers(Certificate, { createdAt: -1 });
export const GET = handlers.GET;
export const POST = handlers.POST;
