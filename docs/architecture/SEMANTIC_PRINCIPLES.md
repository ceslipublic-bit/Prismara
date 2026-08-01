# PRISMARA — SEMANTIC PRINCIPLES

*Principles governing the Semantic Knowledge Graph and its relationships.*

Subordinate to `AI_MANIFESTO.md` and `ARCHITECTURE_PRINCIPLES.md`.

---

## 1. Derived, Never Authoritative

The Semantic Knowledge Graph is derived entirely from the Canonical Editorial
Layer. It is never a source of truth and never mutates canonical content.

## 2. Deterministic Generation

The graph is generated at build time. Identical canonical inputs produce
identical graph outputs. Artifacts are never hand-edited.

## 3. Controlled Vocabulary

Relationships use a controlled, documented vocabulary with stable identifiers.
New relationship or resonance types are added deliberately and documented, never
invented ad hoc.

## 4. Stable Identity

Every node and relationship has a stable identifier and canonical URI so that
references remain durable across regenerations and technology changes.

## 5. Optional Semantic Fields

Semantic enrichment fields on canonical content are optional. Existing content
functions unchanged without them; no editorial rewriting is required to add
semantics.

## 6. Human-Curated, AI-Assisted

AI may suggest relationships and resonances as **proposals** with confidence and
explanation. Humans review, accept, or reject them. AI never finalizes semantic
truth.

## 7. Integrity Validation

Generation fails on broken references, orphan nodes, or invalid relationships.
Validation is part of the build; the graph is never published in an invalid
state.

## 8. Interoperability

The graph supports open, portable formats (JSON, JSON-LD/Schema.org, NDJSON,
CSV) so knowledge remains usable by future consumers and technologies.

## 9. Progressive Enhancement

The site functions fully if the graph is unavailable. Semantic features are
additive and never block core functionality.

---

*See `ARCHITECTURE_PRINCIPLES.md` for structural rules and `AI_MANIFESTO.md` for
the constitutional foundation.*
