import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function DELETE(req) {
  await connectDB();
  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await req.json();
  await Task.deleteOne({ _id: id, userId: user.id });
  return Response.json({ message: "Deleted" });
}

// Keep PUT for updates if needed elsewhere
export async function PUT(req) {
  await connectDB();
  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id, ...updates } = await req.json();
  const task = await Task.findOneAndUpdate(
    { _id: id, userId: user.id },
    updates,
    { new: true },
  );
  return Response.json(task);
}

export async function POST(req) {
  await connectDB();
  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { id, status, completedAt } = await req.json();
  const updates = { status };
  if (status === "completed") updates.completedAt = completedAt || new Date();
  const task = await Task.findOneAndUpdate(
    { _id: id, userId: user.id },
    updates,
    { new: true },
  );
  return Response.json(task);
}
