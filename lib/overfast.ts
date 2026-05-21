export type OverfastHero = {
    name: string;
    role: "tank" | "damage" | "support";
    portrait: string;
  };
  
  export async function getOverfastHero(slug: string): Promise<OverfastHero | null> {
    try {
      const res = await fetch(`https://overfast-api.tekrop.fr/heroes/${slug}`, {
        next: { revalidate: 60 * 60 * 24 },
      });
  
      if (!res.ok) return null;
  
      return res.json();
    } catch {
      return null;
    }
  }