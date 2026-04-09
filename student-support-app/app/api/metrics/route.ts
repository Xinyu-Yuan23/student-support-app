import { usageCards, severeCards, chatCards } from "@/lib/mockData";

export async function GET() {
  return Response.json({
    usageCards,
    severeCards,
    chatCards,
  });
}