import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import pb from '@/lib/pocketbaseClient';
import { format } from 'date-fns';

const BlogPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Philosophy', 'Culture', 'Arts', 'Science'];

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const filter = selectedCategory === 'all' ? '' : `category = "${selectedCategory}"`;
        const records = await pb.collection('articles').getFullList({ filter, sort: '-created', $autoCancel: false });
        setArticles(records);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, [selectedCategory]);

  return (
    <>
      <Helmet>
        <title>Blog - Prismara</title>
        <meta name="description" content="Read insights, perspectives, and manifestos on Prismara" />
      </Helmet>

      <div className="min-h-screen relative bg-background pb-32">
        <div className="absolute top-0 right-0 w-full h-[600px] pointer-events-none opacity-20 blend-screen">
          <img src="https://horizons-cdn.hostinger.com/2048f7f1-e87c-4183-9ae4-9c4fda2321a3/5df86de704c9675bf77318ad59fa28bc.jpg" alt="" className="w-full h-full object-cover filter contrast-125 blur-[2px] saturate-150 hue-rotate-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 relative z-10">
          <h1 className="text-fluid-hero font-display font-bold uppercase tracking-tighter mb-12 mix-blend-exclusion text-foreground">Blog</h1>
          
          <div className="flex flex-wrap gap-4 mb-20 border-b border-white/10 pb-8">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-none font-display uppercase tracking-widest text-xs px-6 h-10 transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(235,168,26,0.3)]' 
                    : 'border-white/20 text-muted-foreground hover:bg-white/5 hover:text-white'
                }`}
              >
                {cat}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-[16/9] rounded-none bg-secondary/30" />)}
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
              {articles.map((article) => (
                <article key={article.id} className="group flex flex-col">
                  <Link to={`/blog/${article.id}`} className="block aspect-[4/3] relative overflow-hidden mb-8 glass-panel border-white/5 hover:border-primary/40 transition-colors duration-500">
                    {article.featuredImage ? (
                      <img src={pb.files.getUrl(article, article.featuredImage)} alt="" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                    ) : (
                      <div className="w-full h-full bg-gradient-cosmic opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
                    )}
                  </Link>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {article.category && (
                        <span className="text-xs font-display font-bold uppercase tracking-widest text-accent">{article.category}</span>
                      )}
                      {article.authorId && (
                        <>
                          <span className="text-muted-foreground/30">•</span>
                          <span className="text-xs font-light text-muted-foreground tracking-wide">By {article.authorId}</span>
                        </>
                      )}
                    </div>
                    <span className="text-xs font-light text-muted-foreground tabular-nums">
                      {article.publishedAt ? format(new Date(article.publishedAt), 'dd.MM.yyyy') : format(new Date(article.created), 'dd.MM.yyyy')}
                    </span>
                  </div>
                  <Link to={`/blog/${article.id}`}>
                    <h2 className="text-3xl font-display font-bold uppercase tracking-tight text-foreground mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-gold transition-all duration-300 leading-none">{article.title}</h2>
                    <p className="text-muted-foreground font-light leading-relaxed line-clamp-3">{article.excerpt || (article.content && article.content.substring(0, 120) + '...')}</p>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 glass-panel border-white/5">
              <p className="font-display uppercase tracking-widest text-muted-foreground">No documents found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogPage;