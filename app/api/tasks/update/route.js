import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

// Handle PUT for editing tasks
export async function PUT(req) {
  await connectDB();
  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { id, title, type, priority, deadline, estimatedTime, resourceUrl } =
    await req.json();

  const task = await Task.findOneAndUpdate(
    { _id: id, userId: user.id },
    { title, type, priority, deadline, estimatedTime, resourceUrl },
    { new: true },
  );

  return Response.json(task);
}

// Handle POST for marking complete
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
