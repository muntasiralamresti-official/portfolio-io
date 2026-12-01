import Skill from "@/lib/models/Skill";
import { createItemHandlers } from "@/lib/crudHandler";

const handlers = createItemHandlers(Skill);
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
