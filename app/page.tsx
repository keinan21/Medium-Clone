import PostList from "@/components/PostList";
import prisma from "@/lib/prisma"; // Panggil file prisma singleton yang kita buat tadi

export default async function Home() {
  // Menarik semua data post beserta data penulisnya dari database
  const posts = await prisma.Post.findMany({
    orderBy: {
      createdAt: 'desc', // Urutkan dari yang terbaru
    },
    include: {
      author: true, // Beritahu Prisma untuk sekalian mengambil data relasi 'User'
    }
  });

  return (
    <main className="container mx-auto p-4 max-w-3xl">
      <section id="hero" className="my-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-4xl font-bold">Welcome to Medium Clone</h1>
          <p className="text-lg text-gray-600">
            A simple clone of the popular blogging platform.
          </p>
        </div>
      </section>
      
      <section id="posts">
        <PostList posts={posts} />
      </section>
    </main>
  );
}