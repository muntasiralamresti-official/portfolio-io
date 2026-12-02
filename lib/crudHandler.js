import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/auth";

export function createCollectionHandlers(Model, sort = { createdAt: -1 }) {
  async function GET(req) {
    const admin = await requireAdmin(req);
    if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
      await connectDB();
      const items = await Model.find({}).sort(sort).lean();
      return NextResponse.json({ items });
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  async function POST(req) {
    const admin = await requireAdmin(req);
    if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
      await connectDB();
      const body = await req.json();
      const created = await Model.create(body);
      revalidatePath("/");
      return NextResponse.json({ item: created }, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  return { GET, POST };
}

export function createItemHandlers(Model) {
  async function PUT(req, context) {
    const admin = await requireAdmin(req);
    if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
      await connectDB();
      const { id } = await context.params;
      const body = await req.json();
      const updated = await Model.findByIdAndUpdate(id, body, { new: true, runValidators: true }).lean();
      if (!updated) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      revalidatePath("/");
      return NextResponse.json({ item: updated });
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  async function DELETE(req, context) {
    const admin = await requireAdmin(req);
    if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
      await connectDB();
      const { id } = await context.params;
      const deleted = await Model.findByIdAndDelete(id).lean();
      if (!deleted) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      revalidatePath("/");
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  return { PUT, DELETE };
}
