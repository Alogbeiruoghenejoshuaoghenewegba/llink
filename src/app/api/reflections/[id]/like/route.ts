import { NextRequest } from "next/server";
import { ReflectionService } from "@/lib/services/reflection.service";
import { requireUser } from "@/lib/utils/auth-guard";
import { ok, handleApiError } from "@/lib/utils/api-response";

const reflectionService = new ReflectionService();

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await requireUser();
    const result = await reflectionService.toggleLike(user.id, params.id);
    return ok(result);
  } catch (error) {
    return handleApiError(error);
  }
}
