import Certificate from "@/lib/models/Certificate";
import { createItemHandlers } from "@/lib/crudHandler";

const handlers = createItemHandlers(Certificate);
export const PUT = handlers.PUT;
export const DELETE = handlers.DELETE;
