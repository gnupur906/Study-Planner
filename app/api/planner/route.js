import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function GET(req) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" });

  const tasks = await Task.find({
    userId: user.id,
    status: "pending",
  });

  // 🔥 SMART SORTING
  const sorted = tasks.sort((a, b) => {
    const priorityWeight = { high: 3, medium: 2, low: 1 };

    const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];

    if (pDiff !== 0) return pDiff;

    // Deadline priority
    return new Date(a.deadline) - new Date(b.deadline);
  });

  // Limit daily workload
  const plan = sorted.slice(0, 5);

  return Response.json(plan);
}
