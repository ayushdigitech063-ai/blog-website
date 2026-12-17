import { useState } from 'react';
import Button from '../../components/ui/Button';

export default function EditorMetadata() {
  const [meta, setMeta] = useState({
    slug: 'home',
    metaTitle: 'BlogSphere - Share Your Voice',
    metaDescription: 'Publish high-impact guest articles and grow your SEO authority.',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="max-w-2xl rounded-xl border border-border bg-white p-6 shadow-sm">
      <h2 className="text-[length:var(--text-section)] font-bold text-navy">
        Page Metadata
      </h2>
      <p className="mt-1 text-[length:var(--text-small)] text-muted">
        Update SEO title and meta description for public pages.
      </p>

      {saved && (
        <div className="mt-4 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2.5 text-[length:var(--text-small)] font-medium text-primary">
          Metadata updated successfully.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
            Page
          </label>
          <select
            value={meta.slug}
            onChange={(e) => {
              setMeta((prev) => ({ ...prev, slug: e.target.value }));
              setSaved(false);
            }}
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
          >
            <option value="home">Home</option>
            <option value="submit-blog">Submit Blog</option>
            <option value="blog-detail">Blog Detail</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
            Meta Title
          </label>
          <input
            type="text"
            value={meta.metaTitle}
            onChange={(e) => {
              setMeta((prev) => ({ ...prev, metaTitle: e.target.value }));
              setSaved(false);
            }}
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-[length:var(--text-small)] font-semibold text-navy">
            Meta Description
          </label>
          <textarea
            rows={3}
            value={meta.metaDescription}
            onChange={(e) => {
              setMeta((prev) => ({ ...prev, metaDescription: e.target.value }));
              setSaved(false);
            }}
            className="w-full rounded-lg border border-border bg-white px-3.5 py-2 text-[length:var(--text-small)] text-navy focus:border-primary focus:outline-none"
          />
        </div>

        <Button type="submit" variant="primary" className="rounded-full px-6">
          Save Metadata
        </Button>
      </form>
    </div>
  );
}
