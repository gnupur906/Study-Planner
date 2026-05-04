import { connectDB } from "@/lib/db";
import Task from "@/models/Task";
import { verifyToken } from "@/middleware/auth";

export async function GET(req) {
  await connectDB();

  const user = verifyToken(req);
  if (!user) return Response.json({ error: "Unauthorized" });

  const tasks = await Task.find({
    userId: user.id,
    status: "completed",
  });

  // Group by date
  const dates = tasks.map((t) => new Date(t.createdAt).toDateString());

  const uniqueDates = [...new Set(dates)].sort(
    (a, b) => new Date(b) - new Date(a),
  );

  let streak = 0;
  let today = new Date();

  for (let i = 0; i < uniqueDates.length; i++) {
    const diff = (today - new Date(uniqueDates[i])) / (1000 * 60 * 60 * 24);

    if (Math.floor(diff) === i) {
      streak++;
    } else break;
  }

  return Response.json({ streak });
}
