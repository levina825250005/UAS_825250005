import PageHero from "../components/PageHero.jsx";
import BlogGrid from "../components/BlogGrid.jsx";
import News from "../components/home/News.jsx";

export default function BlogGridPage() {
  return (
    <>
      <PageHero title="Our Blog" />
      <BlogGrid />
      <News grey={false} />
    </>
  );
}
