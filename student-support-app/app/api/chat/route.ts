export async function POST(request: Request) {
    const body = await request.json();
  
    return Response.json({
      reply: `You said: ${body.message}. This is a mock AI response.`,
    });
  }