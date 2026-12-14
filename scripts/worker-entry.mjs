// Entry for the advanced-mode _worker.js used by direct-upload deploys (see scripts/build-worker.sh).
// Only /api/e runs code; everything else is served as static files.
import { onRequestPost, onRequest } from "../functions/api/e.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/e") {
      return request.method === "POST" ? onRequestPost({ request, env, ctx }) : onRequest();
    }
    return env.ASSETS.fetch(request);
  },
};
