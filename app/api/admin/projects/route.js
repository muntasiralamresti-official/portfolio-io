import Project from "@/lib/models/Project";
import { createCollectionHandlers } from "@/lib/crudHandler";

const handlers = createCollectionHandlers(Project, { createdAt: -1 });
export const GET = handlers.GET;
export const POST = handlers.POST;
