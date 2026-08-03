"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function DeleteAllMangaButton({ count }: { count: number }) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function handleDeleteAll() {
    if (
      !confirm(
        `Hapus SEMUA ${count} manga beserta semua chapter dan halamannya? Tindakan ini tidak bisa dibatalkan.`
      )
    ) {
      return;
    }
    setLoading(true);
    const { error } = await supabase
      .from("manga")
      .delete()
      .not("id", "is", null);
    setLoading(false);
    if (error) {
      alert("Gagal menghapus semua manga: " + error.message);
      return;
    }
    router.refresh();
  }

  if (count === 0) return null;

  return (
    <button
      onClick={handleDeleteAll}
      disabled={loading}
      className="text-xs font-mono border border-line px-3 py-2 hover:bg-stamp hover:border-stamp focus-ring disabled:opacity-50"
    >
      {loading ? "..." : "Hapus Semua"}
    </button>
  );
}
