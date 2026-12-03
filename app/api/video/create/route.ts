import { getRecipe } from "../../../../lib/content";
import { submitHiggsfieldVideo } from "../../../../lib/higgsfield-video";
import { generateRecipeVideoScript } from "../../../../lib/recipe-video-script";
import {
  authenticate, clipSeconds, failure, issueTicket, readCreationRequest,
  readTicket, reply, setupStatus, StudioError,
} from "../../../../lib/recipe-video-jobs";

export const runtime = "nodejs";
export const maxDuration = 60;

export function GET() {
  return reply(setupStatus());
}

export async function POST(request: Request) {
  try {
    const password = authenticate(request);
    const { recipeSlug, format, requestId, preparationToken } = await readCreationRequest(request);
    if (typeof requestId !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(requestId) ||
        typeof recipeSlug !== "string" || recipeSlug.length > 180 ||
        (format !== "portrait" && format !== "landscape")) {
      throw new StudioError(400, "레시피와 화면 비율을 다시 선택해 주세요.");
    }
    const recipe = getRecipe(recipeSlug);
    if (!recipe) throw new StudioError(404, "선택한 레시피를 찾지 못했습니다.");
    if (preparationToken === undefined) {
      const { ready, missing } = setupStatus();
      if (!ready) throw new StudioError(503, "제작실 서버 설정이 필요합니다. " + missing.join(", "));
      const script = await generateRecipeVideoScript(recipe, { durationSeconds: clipSeconds, signal: request.signal });
      return reply({
        script: script.narration,
        preparationToken: issueTicket({ kind: "prepared", recipeSlug, format, requestId, ...script }, password),
      });
    }

    // Persist the signed script in the browser before submitting a billable video job.
    // A lost submission response can then be retried with exactly the same payload and key.
    const prepared = readTicket(preparationToken, "prepared", password);
    if (prepared.recipeSlug !== recipeSlug || prepared.requestId !== requestId || prepared.format !== format) {
      throw new StudioError(400, "선택한 레시피와 저장된 제작 요청이 일치하지 않습니다.");
    }
    const providerId = await submitHiggsfieldVideo({
      prompt: [
        prepared.videoPrompt,
        "Audio: cooking sounds beneath a clear off-camera Korean voice-over. The narrator speaks this exact line once in Korean:",
        prepared.narration,
      ].join("\n"),
      aspectRatio: format === "portrait" ? "9:16" : "16:9",
      duration: clipSeconds,
      idempotencyKey: "manna-clip-" + requestId,
    }, request.signal);
    return reply({ jobId: issueTicket({ kind: "submitted", providerId }, password), script: prepared.narration }, 202);
  } catch (error) { return failure(error); }
}
