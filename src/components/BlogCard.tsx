export default function BlogCard({ blog }: { blog: { id: number, title: string, excerpt: string, date: string } }) {
  return (
    <article className="bg-white rounded mt-5 cursor-pointer">
      <small className="text-gray-500">{blog.date}</small>
      <h3 className="font-semibold pt-2">{blog.title}</h3>
      <p className="mt-2 text-gray-500">{blog.excerpt}</p>
      <a href="" className="block pt-3 text-green-500">
        Read full post
      </a>
    </article>
  )
}