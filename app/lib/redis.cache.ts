import { redis } from "./redis.server";

export async function getCached<T>(
  key: string,
  fetchData: () => Promise<T>,
  seconds = 60,
): Promise<T> {
  try {
    // Check Redis first
    const cached = await redis.get<T>(key);

    if (cached !== null) {
      return cached;
    }

    // Fetch from database if cache is empty
    const data = await fetchData();

    // Save result in Redis
    await redis.set(key, data, {
      ex: seconds,
    });

    return data;
  } catch (error) {
    console.error("Redis error:", error);

    // Fall back to database if Redis fails
    return await fetchData();
  }
}
