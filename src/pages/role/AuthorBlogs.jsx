import { FaEdit, FaPlus } from 'react-icons/fa';
import Button from '../../components/ui/Button';

const MY_BLOGS = [
  { id: 1, title: 'Getting Started with Technical SEO', status: 'Published' },
  { id: 2, title: 'Content Strategy for Startups', status: 'Draft' },
];

export default function AuthorBlogs() {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[length:var(--text-section)] font-bold text-navy">
            My Blogs
          </h2>
          <p className="mt-1 text-[length:var(--text-small)] text-muted">
            Submit new blogs and edit your existing submissions.
          </p>
        </div>

        <Button to="/role/author/submit-blog" variant="primary" className="rounded-full">
          <FaPlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Submit Blog</span>
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[length:var(--text-small)]">
          <thead>
            <tr className="border-b border-border bg-background text-navy">
              <th className="px-4 py-3 font-semibold">Title</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MY_BLOGS.map((blog) => (
              <tr key={blog.id} className="hover:bg-background/60">
                <td className="px-4 py-3 font-semibold text-navy">{blog.title}</td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 font-medium text-primary">
                    {blog.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Button variant="outline-primary" className="px-3 py-1.5">
                    <FaEdit className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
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
