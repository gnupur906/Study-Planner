import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function POST(req) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" });

  const body = await req.json();

  const task = await Task.create({
    ...body,
    userId: user.id,
  });

  return Response.json(task);
}
