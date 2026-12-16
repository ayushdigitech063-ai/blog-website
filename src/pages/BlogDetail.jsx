import Breadcrumb from '../components/blog-detail/Breadcrumb';
import ArticleHeader from '../components/blog-detail/ArticleHeader';
import KeyTakeaways from '../components/blog-detail/KeyTakeaways';
import TableOfContents from '../components/blog-detail/TableOfContents';
import RelatedPosts from '../components/blog-detail/RelatedPosts';
import Newsletter from '../components/blog-detail/Newsletter';
import AuthorCard from '../components/blog-detail/AuthorCard';
import Comments from '../components/blog-detail/Comments';

export default function BlogDetail() {
  return (
    <div>
      <h1>BlogDetail</h1>
      <Breadcrumb />
      <ArticleHeader />
      <KeyTakeaways />
      <TableOfContents />
      <RelatedPosts />
      <Newsletter />
      <AuthorCard />
      <Comments />
    </div>
  );
}
