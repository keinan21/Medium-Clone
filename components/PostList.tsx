import React from 'react';
import PostCard from './PostCard';

// Kita definisikan tipe datanya agar TypeScript tidak marah
interface PostListProps {
  posts: any[];
}

const PostList = ({ posts }: PostListProps) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Recent Posts</h2>
      <div className="grid gap-4">
        {posts.map(post => (
          <PostCard
            key={post.id}
            id={post.id}
            judul={post.judul}
            isi={post.isi}
            penulis={post.author.nama}
          />
        ))}
      </div>
    </div>
  )
}

export default PostList;