export async function GET() {
    return Response.json({
      moods: ["Great", "Okay", "Stressed", "Sad", "Angry"],
    });
  }
  
  export async function POST(request: Request) {
    const body = await request.json();
  
    return Response.json({
      success: true,
      savedMood: body.mood,
    });
  }