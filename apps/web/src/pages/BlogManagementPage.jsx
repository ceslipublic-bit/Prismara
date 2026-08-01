import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

const BlogManagementPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingArticle, setEditingArticle] = useState(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    excerpt: '',
    featuredImage: null
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const records = await pb.collection('articles').getFullList({
        sort: '-publishedAt',
        $autoCancel: false
      });
      setArticles(records);
    } catch (err) {
      console.error('Failed to fetch articles:', err);
      toast.error('Failed to load articles');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title);
    formDataToSend.append('content', formData.content);
    formDataToSend.append('category', formData.category);
    formDataToSend.append('excerpt', formData.excerpt);
    if (formData.featuredImage) formDataToSend.append('featuredImage', formData.featuredImage);
    if (!editingArticle) {
      formDataToSend.append('authorId', pb.authStore.model.id);
    }

    try {
      if (editingArticle) {
        await pb.collection('articles').update(editingArticle.id, formDataToSend, { $autoCancel: false });
        toast.success('Article updated');
      } else {
        await pb.collection('articles').create(formDataToSend, { $autoCancel: false });
        toast.success('Article published');
      }
      setFormData({ title: '', content: '', category: '', excerpt: '', featuredImage: null });
      setEditingArticle(null);
      setIsAddDialogOpen(false);
      fetchArticles();
    } catch (err) {
      console.error('Failed to save article:', err);
      toast.error('Failed to save article');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article? This action cannot be undone.')) return;

    try {
      await pb.collection('articles').delete(id, { $autoCancel: false });
      toast.success('Article deleted');
      fetchArticles();
    } catch (err) {
      console.error('Delete failed:', err);
      toast.error('Failed to delete article');
    }
  };

  const openEditDialog = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      category: article.category || '',
      excerpt: article.excerpt || '',
      featuredImage: null
    });
  };

  return (
    <>
      <Helmet>
        <title>Blog management - Quantum Sound</title>
        <meta name="description" content="Manage editorial content" />
      </Helmet>

      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Blog management</h1>
              <p className="text-muted-foreground">Create and manage editorial content</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  New article
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">Create article</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Title *</Label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      required
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger className="bg-muted border-border text-foreground">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="Philosophy" className="text-card-foreground">Philosophy</SelectItem>
                        <SelectItem value="Culture" className="text-card-foreground">Culture</SelectItem>
                        <SelectItem value="Arts" className="text-card-foreground">Arts</SelectItem>
                        <SelectItem value="Science" className="text-card-foreground">Science</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Excerpt</Label>
                    <Textarea
                      value={formData.excerpt}
                      onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                      placeholder="Brief summary for article preview"
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Content *</Label>
                    <Textarea
                      value={formData.content}
                      onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                      required
                      rows={12}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-card-foreground">Featured image</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFormData(prev => ({ ...prev, featuredImage: e.target.files[0] }))}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Publish article
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : articles.length > 0 ? (
            <div className="space-y-4">
              {articles.map((article) => (
                <div key={article.id} className="bg-card rounded-xl p-6 shadow-lg border border-border flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-card-foreground truncate">{article.title}</h3>
                      {article.category && (
                        <span className="text-xs font-semibold text-primary uppercase tracking-wide px-2 py-1 bg-primary/20 rounded">
                          {article.category}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {article.excerpt || article.content.substring(0, 150) + '...'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(article)}
                          className="text-card-foreground hover:text-primary"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-card border-border max-w-3xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-card-foreground">Edit article</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label className="text-card-foreground">Title</Label>
                            <Input
                              value={formData.title}
                              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                              className="bg-muted border-border text-foreground"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-card-foreground">Content</Label>
                            <Textarea
                              value={formData.content}
                              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                              rows={12}
                              className="bg-muted border-border text-foreground"
                            />
                          </div>
                          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                            Save changes
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(article.id)}
                      className="text-card-foreground hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-xl border border-border">
              <BookOpen className="w-16 h-16 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground">No articles yet</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogManagementPage;