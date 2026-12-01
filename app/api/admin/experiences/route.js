import Experience from "@/lib/models/Experience";
import { createCollectionHandlers } from "@/lib/crudHandler";

const handlers = createCollectionHandlers(Experience, { createdAt: -1 });
export const GET = handlers.GET;
export const POST = handlers.POST;
