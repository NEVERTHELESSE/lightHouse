import { Redis } from "@upstash/redis";

// export const redis = Redis.fromEnv();

export const redis = new Redis({
  url: "https://capable-asp-194862.upstash.io",
  token: "gQAAAAAAAvkuAAIgcDIxNWFjMDA0MDFjZDE0ZmM1OWM2NDBjZDVmMTg3YTRhNQ",
});
