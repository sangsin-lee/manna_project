import { getHiggsfieldVideoStatus } from "../../../../../lib/higgsfield-video";
import { authenticate, failure, readTicket, reply } from "../../../../../lib/recipe-video-jobs";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const password = authenticate(request);
    const token = new URL(request.url).searchParams.get("jobId");
    const job = readTicket(token, "submitted", password);
    const result = await getHiggsfieldVideoStatus(job.providerId, request.signal);
    if (result.status === "failed") return reply({ status: "failed", error: result.message });
    if (result.status === "in_progress") return reply({ status: "running" });
    return reply(result);
  } catch (error) { return failure(error); }
}
