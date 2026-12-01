import Experience from "@/lib/models/Experience";
import { createItemHandlers } from "@/lib/crudHandler";

const handlers = createItemHandlers(Experience);
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
