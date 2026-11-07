import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const notiApiBase = process.env.NOTI_API_BASE;
  if (!notiApiBase) {
    return NextResponse.json(
      { message: 'Service temporarily unavailable: missing NOTI_API_BASE' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();

    if (!body?.email || typeof body.email !== 'string') {
      return NextResponse.json({ message: 'Email is required' }, { status: 400 });
    }

    const res = await fetch(`${notiApiBase}/subscribers/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: body.email.trim().toLowerCase() }),
    });

    const data = await res.json().catch(() => ({}));

    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
