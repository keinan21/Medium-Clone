import { notFound, redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";
import { Trash, Pen } from "lucide-react";

// 1. Ubah tipe params menjadi Promise
interface DetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PostDetailPage({ params }: DetailPageProps) {
  // 2. Tambahkan 'await' sebelum mengekstrak isi params
  const { id } = await params;

  // Sisa kodenya sama persis seperti sebelumnya
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
    include: {
      author: true,
    },
  });

  if (!post) {
    notFound();
  }

  async function deletePost() {
    "use server"; 
    
    // Hapus data dari database menggunakan Prisma
    await prisma.post.delete({
      where: {
        id: id,
      },
    });

    // Setelah terhapus, tendang user kembali ke halaman Home
    redirect("/");
  }

  return (
    <main className="container mx-auto p-4 mt-10">
      <div className="flex justify-between items-center mb-8">
        <Link href="/">
          <Button variant="outline">← Kembali</Button>
        </Link>

        {/* Tombol Delete dibungkus Form agar bisa memanggil Server Action */}
        <form action={deletePost}>
          <ButtonGroup>
            <Button variant="destructive" type="submit">
              <Trash className="w-4 h-4 mr-2" /> Hapus
            </Button>
            <ButtonGroupSeparator />
            <Button variant="secondary" asChild>
              <Link href={`/post/${id}/update`}>
                <Pen className="w-4 h-4 mr-2" /> Edit
              </Link>
            </Button> 
          </ButtonGroup>
        </form>
      </div>
      <article className="prose lg:prose-xl">
        <h1 className="text-4xl font-bold mb-2">{post.judul}</h1>
        <p className="text-gray-500 mb-8">
          Ditulis oleh: <span className="font-semibold">{post.author.nama}</span>
        </p>
        
        <div className="text-gray-800 leading-relaxed whitespace-pre-wrap text-justify">
          {post.isi}
        </div>
      </article>
    </main>
  );
}