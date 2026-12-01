import Project from "@/lib/models/Project";
import { createItemHandlers } from "@/lib/crudHandler";

const handlers = createItemHandlers(Project);
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
