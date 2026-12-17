import { FaEdit } from 'react-icons/fa';
import Button from '../../components/ui/Button';

const SAMPLE_BLOGS = [
  { id: 1, title: 'Top 10 SEO Trends in 2026', author: 'Aarav Sharma', status: 'Published' },
  { id: 2, title: 'Scaling Content Marketing', author: 'Rohan Mehta', status: 'Pending Review' },
];

export default function EditorBlogs() {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-[length:var(--text-section)] font-bold text-navy">
          All Blogs
        </h2>
        <p className="mt-1 text-[length:var(--text-small)] text-muted">
          Editors can post and update any blog. Page deletion is disabled.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
          <thead>
            <tr className="border-b border-border bg-background text-navy">
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold">Author</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {SAMPLE_BLOGS.map((blog) => (
              <tr key={blog.id} className="hover:bg-background/60">
                <td className="px-4 py-3 font-semibold text-navy">{blog.title}</td>
                <td className="px-4 py-3 text-muted">{blog.author}</td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 font-medium text-primary">
                    {blog.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Button variant="outline-primary" className="px-3 py-1.5">
                    <FaEdit className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit Blog</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
