import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';
import { format } from 'date-fns';

const ArticleDetailPage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [id]);

  const fetchArticle = async () => {
    try {
      const record = await pb.collection('articles').getOne(id, { $autoCancel: false });
      setArticle(record);

      if (record.category) {
        const related = await pb.collection('articles').getList(1, 3, {
          filter: `category = "${record.category}" && id != "${id}"`,
          sort: '-created',
          $autoCancel: false
        });
        setRelatedArticles(related.items);
      }
    } catch (err) {
      console.error('Failed to fetch article:', err);
      toast.error('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-32 mb-8 bg-secondary/30 rounded-none" />
          <Skeleton className="h-12 w-3/4 mb-4 bg-secondary/30 rounded-none" />
          <Skeleton className="h-6 w-1/4 mb-8 bg-secondary/30 rounded-none" />
          <Skeleton className="aspect-[21/9] rounded-none mb-12 bg-secondary/30" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full bg-secondary/30 rounded-none" />
            <Skeleton className="h-4 w-full bg-secondary/30 rounded-none" />
            <Skeleton className="h-4 w-3/4 bg-secondary/30 rounded-none" />
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2 font-display uppercase tracking-widest">Document Missing</h2>
          <Button asChild className="mt-4 bg-primary text-primary-foreground hover:bg-white rounded-none font-display uppercase tracking-widest">
            <Link to="/blog">Return to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${article.title} - Prismara`}</title>
        <meta name="description" content={article.excerpt || article.content.substring(0, 160)} />
      </Helmet>

      <div className="min-h-screen bg-background py-20 relative">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Button asChild variant="ghost" className="mb-12 text-muted-foreground hover:text-accent rounded-none font-display uppercase tracking-widest text-xs">
            <Link to="/blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Blog Archive
            </Link>
          </Button>

          {article.category && (
            <span className="inline-block text-xs font-display font-bold text-gradient-gold uppercase tracking-widest mb-6">
              {article.category}
            </span>
          )}

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-8 uppercase tracking-tighter leading-none mix-blend-difference">
            {article.title}
          </h1>

          <div className="flex items-center gap-4 text-muted-foreground font-display text-sm tracking-widest uppercase mb-12 border-b border-white/10 pb-8">
            {article.authorId && (
              <>
                <span className="text-accent font-bold">By {article.authorId}</span>
                <span className="text-white/20">|</span>
              </>
            )}
            <time>
              {article.publishedAt ? format(new Date(article.publishedAt), 'dd.MM.yyyy') : format(new Date(article.created), 'dd.MM.yyyy')}
            </time>
          </div>

          {article.featuredImage ? (
            <div className="aspect-[21/9] rounded-none overflow-hidden mb-16 border border-white/5 relative group">
              <img
                src={pb.files.getUrl(article, article.featuredImage)}
                alt={article.title}
                className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 group-hover:saturate-150 transition-all duration-1000"
              />
              <div className="absolute inset-0 border border-primary/10 pointer-events-none mix-blend-overlay" />
            </div>
          ) : (
            <div className="aspect-[21/9] rounded-none overflow-hidden mb-16 relative bg-gradient-cosmic opacity-40" />
          )}

          <div className="prose prose-invert prose-lg max-w-none">
            {article.excerpt && (
              <p className="text-2xl font-serif text-accent/90 italic leading-relaxed mb-10 pb-10 border-b border-white/5">
                {article.excerpt}
              </p>
            )}
            <div className="text-foreground/90 leading-relaxed whitespace-pre-wrap font-serif text-xl">
              {article.content}
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 border-t border-white/10 pt-20">
            <h2 className="text-3xl font-display font-bold uppercase tracking-tighter text-foreground mb-12">Related Documents</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {relatedArticles.map((related) => (
                <article key={related.id}>
                  <Link to={`/blog/${related.id}`} className="group block glass-panel p-4 border border-white/5 hover:border-primary/30 transition-colors duration-300">
                    <div className="aspect-[4/3] rounded-none overflow-hidden mb-6 bg-muted relative">
                      {related.featuredImage ? (
                        <img
                          src={pb.files.getUrl(related, related.featuredImage)}
                          alt={related.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter opacity-80 group-hover:opacity-100"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-cosmic opacity-30 flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-accent/40" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase tracking-tight text-foreground mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-gold transition-all duration-300 line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-light line-clamp-3">
                      {related.excerpt || (related.content && related.content.substring(0, 100) + '...')}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default ArticleDetailPage;