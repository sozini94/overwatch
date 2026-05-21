import { NextResponse } from 'next/server';

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const res = await fetch(`https://overfast-api.tekrop.fr/heroes/${slug}`, {
      next: { revalidate: 60 * 60 * 24 }
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Hero not found' }, { status: 404 });
    }

    const data = await res.json();

    return NextResponse.json({
      name: data.name,
      role: data.role,
      portrait: data.portrait,
      background: data.backgrounds?.[1]?.url ?? data.backgrounds?.[0]?.url ?? null
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load hero image' }, { status: 500 });
  }
}
