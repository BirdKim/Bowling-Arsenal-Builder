import { listBalls } from "../server/balls.js";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  try {
    const balls = await listBalls();
    return response.status(200).json(balls);
  } catch (error) {
    console.error("Failed to load balls from Supabase:", error);
    return response.status(500).json({ error: "Unable to load the ball catalog right now." });
  }
}
