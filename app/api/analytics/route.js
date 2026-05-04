import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function GET(req) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" });

  const tasks = await Task.find({ userId: user.id });

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  const dsa = tasks.filter((t) => t.type === "DSA").length;
  const subject = tasks.filter((t) => t.type === "Subject").length;
  const interview = tasks.filter((t) => t.type === "Interview").length;

  return Response.json({
    total,
    completed,
    completionRate: total ? (completed / total) * 100 : 0,
    breakdown: { dsa, subject, interview },
  });
}
