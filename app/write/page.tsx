import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function WritePage() {
  // Ini adalah Server Action
  async function createPost(formData: FormData) {
    "use server"; // Mantra wajib untuk menjalankan fungsi ini di server

    const judul = formData.get("judul") as string;
    const isi = formData.get("isi") as string;

    // Untuk sementara, kita ambil User pertama dari database sebagai penulis
    // (Karena kita belum buat sistem Login/Auth)
    const user = await prisma.user.findFirst();

    if (!user) {
      throw new Error("User tidak ditemukan. Buat user dulu di Prisma Studio!");
    }

    // Simpan ke Database
    await prisma.post.create({
      data: {
        judul,
        isi,
        authorId: user.id,
      },
    });

    // Setelah berhasil, lempar pengguna kembali ke halaman depan
    redirect("/");
  }

  return (
    <main className="container mx-auto p-4 max-w-2xl mt-10">
      <h1 className="text-3xl font-bold mb-8">Tulis Artikel Baru</h1>

      <form action={createPost} className="flex flex-col gap-6">
        <div className="grid gap-1">
          <Label htmlFor="judul" className="hidden">Judul Artikel</Label>
          <Input 
            id="judul" 
            name="judul" 
            placeholder="Judul" 
            required 
            className="bg-transparent border-none h-auto lg:text-5xl text-5xl font-bold"
          />
        </div>
        <hr />
        <div className="grid gap-2">
          <Label htmlFor="isi" className="hidden">Konten Artikel</Label>
          <Textarea 
            id="isi" 
            name="isi" 
            placeholder="Ceritakan ide hebatmu di sini..." 
            rows={10} 
            required 
            className="bg-transparent"
          />
        </div>

        <Button type="submit" className="w-full cursor-pointer">
          Publish Sekarang
        </Button>
      </form>
    </main>
  );
}