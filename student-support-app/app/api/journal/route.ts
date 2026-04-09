export async function GET() {
    return Response.json({
      entries: [
        {
          id: 1,
          title: "Today’s reflection",
          content: "I felt more calm after taking a walk.",
        },
      ],
    });
  }
  
  export async function POST(request: Request) {
    const body = await request.json();
  
    return Response.json({
      success: true,
      entry: body,
    });
  }