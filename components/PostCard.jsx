import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


export default function PostCard({ id, judul, isi, penulis }) {
  return (
    <Link href={`/post/${id}`} className="block transition-transform hover:-translate-y-1">
      <Card className="w-full h-full cursor-pointer hover:shadow-md">
        <CardHeader>
          <CardTitle>{judul}</CardTitle>
          <CardDescription>Oleh: {penulis}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 line-clamp-3">{isi}</p>
        </CardContent>
      </Card>
    </Link>
  )
}