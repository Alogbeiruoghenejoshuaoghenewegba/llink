import { NextRequest } from "next/server";
import { EventService } from "@/lib/services/event.service";
import { requireAdmin } from "@/lib/utils/auth-guard";
import { updateEventSchema } from "@/lib/validation/events";
import { ok, handleApiError } from "@/lib/utils/api-response";

const eventService = new EventService();

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const event = await eventService.get(params.id);
    return ok(event);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();
    const body = await request.json();
    const input = updateEventSchema.parse(body);
    const event = await eventService.update(params.id, input);
    return ok(event);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();
    await eventService.remove(params.id);
    return ok({ deleted: true });
  } catch (error) {
    return handleApiError(error);
  }
}
