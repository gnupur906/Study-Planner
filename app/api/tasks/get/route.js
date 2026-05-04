import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function GET(req) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" });

  const tasks = await Task.find({ userId: user.id });

  return Response.json(tasks);
}
