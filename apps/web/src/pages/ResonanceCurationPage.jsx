import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext.jsx';
import SEOHead from '@/components/SEOHead.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Trash2, Check, X, Plus, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import {
  RESONANCE_TYPES,
  RESONANCE_TYPE_KEYS,
  REVIEW_STATUSES,
  AUTHOR_TYPES,
} from '@/resonance/resonanceSchema';
import {
  listAllResonances,
  createResonance,
  setReviewStatus,
  deleteResonance,
} from '@/resonance/resonanceService';

/**
 * PRISMARA — PHASE VII: Resonance Engine — Curation Workflow.
 *
 * Human-first by design: every resonance a human creates here is saved
 * as `review_status: approved` immediately (the human IS the authority).
 * An `author_type: ai` entry always starts `pending` and must be
 * explicitly approved by a human before it appears anywhere on the
 * public site — AI never becomes the source of truth.
 */
const emptyForm = {
  sourceEntity: '',
  targetEntity: '',
  resonanceType: RESONANCE_TYPE_KEYS[0],
  explanation: '',
  confidenceScore: '',
  authorType: AUTHOR_TYPES.HUMAN,
  authorLabel: '',
};

const ResonanceCurationPage = () => {
  const { currentUser } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const list = await listAllResonances();
    setItems(list);
    setLoading(false);
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') load();
  }, [currentUser]);

  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== 'admin') return <Navigate to="/" replace />;

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.sourceEntity || !form.targetEntity || !form.explanation) {
      toast.error('Source, target, and explanation are required.');
      return;
    }
    setSaving(true);
    try {
      await createResonance({
        ...form,
        confidenceScore: form.confidenceScore ? Number(form.confidenceScore) : null,
        // Humans are the final authority: a human-authored entry is
        // approved on creation; an AI-authored suggestion always waits
        // for explicit human review.
        reviewStatus:
          form.authorType === AUTHOR_TYPES.AI ? REVIEW_STATUSES.PENDING : REVIEW_STATUSES.APPROVED,
      });
      toast.success('Resonance saved.');
      setForm(emptyForm);
      load();
    } catch (err) {
      toast.error('Failed to save resonance.');
    } finally {
      setSaving(false);
    }
  };

  const handleReview = async (id, status) => {
    await setReviewStatus(id, status);
    load();
  };

  const handleDelete = async (id) => {
    await deleteResonance(id);
    load();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SEOHead title="Resonance Curation | Prismara Quest" pageType="default" />
      <header className="mb-10">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Sparkles className="w-5 h-5" strokeWidth={1.75} />
          <span className="text-xs font-semibold uppercase tracking-widest">Phase VII</span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Resonance Curation</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Create interpretive pathways between canonical entities. Every resonance requires an
          explanation — no opaque connections. Canonical content is never modified here.
        </p>
      </header>

      <Card className="mb-10">
        <CardHeader>
          <CardTitle className="text-lg">New Resonance</CardTitle>
          <CardDescription>
            Reference entities by id, e.g. <code>page:philosophy</code>, <code>page:culture</code>,{' '}
            <code>track:&lt;id&gt;</code>, <code>concept:&lt;id&gt;</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium">Source entity</label>
              <Input
                value={form.sourceEntity}
                onChange={(e) => setForm((f) => ({ ...f, sourceEntity: e.target.value }))}
                placeholder="page:philosophy"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Target entity</label>
              <Input
                value={form.targetEntity}
                onChange={(e) => setForm((f) => ({ ...f, targetEntity: e.target.value }))}
                placeholder="page:arts"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Resonance type</label>
              <Select
                value={form.resonanceType}
                onValueChange={(v) => setForm((f) => ({ ...f, resonanceType: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RESONANCE_TYPE_KEYS.map((key) => (
                    <SelectItem key={key} value={key}>
                      {RESONANCE_TYPES[key].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {RESONANCE_TYPES[form.resonanceType]?.definition}
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Author</label>
              <Select
                value={form.authorType}
                onValueChange={(v) => setForm((f) => ({ ...f, authorType: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={AUTHOR_TYPES.HUMAN}>Human (approved immediately)</SelectItem>
                  <SelectItem value={AUTHOR_TYPES.AI}>AI suggestion (requires review)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium">Explanation (required)</label>
              <Textarea
                value={form.explanation}
                onChange={(e) => setForm((f) => ({ ...f, explanation: e.target.value }))}
                placeholder="Why are these two ideas connected?"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Confidence (optional, 0–1)</label>
              <Input
                type="number"
                min="0"
                max="1"
                step="0.05"
                value={form.confidenceScore}
                onChange={(e) => setForm((f) => ({ ...f, confidenceScore: e.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={saving} className="gap-2">
                <Plus className="w-4 h-4" /> Save resonance
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Existing resonances ({items.length})</h2>
        <Button variant="ghost" size="sm" onClick={load} className="gap-2">
          <RefreshCw className="w-4 h-4" /> Refresh
        </Button>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-sm">Loading&hellip;</p>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground text-sm">No resonances curated yet.</p>
      ) : (
        <ul className="space-y-4">
          {items.map((r) => (
            <li key={r.id} className="border border-border rounded-lg p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="secondary">{RESONANCE_TYPES[r.resonanceType]?.label || r.resonanceType}</Badge>
                <Badge
                  variant={
                    r.reviewStatus === 'approved'
                      ? 'default'
                      : r.reviewStatus === 'rejected'
                        ? 'destructive'
                        : 'outline'
                  }
                >
                  {r.reviewStatus}
                </Badge>
                <Badge variant="outline">{r.authorType}</Badge>
                <span className="text-sm text-muted-foreground">
                  {r.sourceEntity} &rarr; {r.targetEntity}
                </span>
              </div>
              <p className="text-sm mb-3">{r.explanation}</p>
              <div className="flex gap-2">
                {r.reviewStatus !== 'approved' && (
                  <Button size="sm" variant="outline" className="gap-1" onClick={() => handleReview(r.id, 'approved')}>
                    <Check className="w-3.5 h-3.5" /> Approve
                  </Button>
                )}
                {r.reviewStatus !== 'rejected' && (
                  <Button size="sm" variant="outline" className="gap-1" onClick={() => handleReview(r.id, 'rejected')}>
                    <X className="w-3.5 h-3.5" /> Reject
                  </Button>
                )}
                <Button size="sm" variant="ghost" className="gap-1 text-destructive" onClick={() => handleDelete(r.id)}>
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResonanceCurationPage;
