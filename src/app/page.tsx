import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: sites, error } = await supabase.from("sites").select("*");

  if (error) {
    console.error("Supabase error:", error);   // <-- add this
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold mb-4">AdvisorLens – Sites</h1>
      <ul className="list-disc pl-6 space-y-2">
        {sites?.map((s) => (
          <li key={s.id}>
            <a href={s.rss_url} className="text-blue-600 underline">
              {s.name}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
