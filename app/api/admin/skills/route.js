import Skill from "@/lib/models/Skill";
import { createCollectionHandlers } from "@/lib/crudHandler";

const handlers = createCollectionHandlers(Skill, { createdAt: -1 });
export const GET = handlers.GET;
export const POST = handlers.POST;
