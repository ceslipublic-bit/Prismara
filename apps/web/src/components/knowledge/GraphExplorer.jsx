import React, { useEffect, useMemo, useRef, useState } from 'react';

const TYPE_COLORS = {
  EditorialPage: '#c9a45c',
  PhilosophyConcept: '#7ea8c4',
  Theme: '#8fae7b',
  Publication: '#b98cc9',
  Person: '#e0955a',
  Organization: '#5c9fc9',
  MusicTrack: '#d97b8f',
  Project: '#a3a3a3',
};

function colorFor(type) {
  return TYPE_COLORS[type] || '#9a9a9a';
}

/**
 * PRISMARA — PHASE XII: Graph Exploration.
 * A lightweight, dependency-free force-directed visualization of the
 * Semantic Knowledge Graph — canvas rendering, no external graph library.
 * Purely a visualization: it reads `{ nodes, edges }` already derived from
 * canonical content (`discovery.getGraphForVisualization`) and never
 * invents relationships of its own.
 */
const GraphExplorer = ({ graph, className = '' }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const simRef = useRef({ nodes: [], edges: [], transform: { x: 0, y: 0, k: 1 } });
  const dragRef = useRef({ node: null, panning: false, lastX: 0, lastY: 0 });
  const [selected, setSelected] = useState(null);
  const [size, setSize] = useState({ w: 800, h: 520 });

  const neighbourIds = useMemo(() => {
    if (!selected) return null;
    const set = new Set([selected]);
    for (const e of graph.edges) {
      if (e.source === selected) set.add(e.target);
      if (e.target === selected) set.add(e.source);
    }
    return set;
  }, [selected, graph.edges]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      setSize({ w: Math.max(320, width), h: 520 });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Initialize simulation nodes with a deterministic circular layout seed,
  // clustered loosely by type so related node types start near each other.
  useEffect(() => {
    const typeOrder = Array.from(new Set(graph.nodes.map((n) => n.type)));
    const clusterCenters = new Map(
      typeOrder.map((type, i) => {
        const angle = (i / typeOrder.length) * Math.PI * 2;
        return [type, { x: Math.cos(angle) * 180, y: Math.sin(angle) * 180 }];
      })
    );
    const nodes = graph.nodes.map((n, i) => {
      const center = clusterCenters.get(n.type) || { x: 0, y: 0 };
      const angle = (i * 137.5 * Math.PI) / 180;
      const r = 20 + (i % 12) * 10;
      return {
        ...n,
        x: center.x + Math.cos(angle) * r,
        y: center.y + Math.sin(angle) * r,
        vx: 0,
        vy: 0,
      };
    });
    simRef.current = { nodes, edges: graph.edges, transform: { x: size.w / 2, y: size.h / 2, k: 1 } };
  }, [graph]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let frame;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    function tick() {
      const { nodes, edges } = simRef.current;
      const byId = new Map(nodes.map((n) => [n.id, n]));

      // Simple force simulation: mild repulsion, spring edges, centering.
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        let fx = -a.x * 0.002;
        let fy = -a.y * 0.002;
        for (let j = 0; j < nodes.length; j += 1) {
          if (i === j) continue;
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy || 1;
          const force = 900 / distSq;
          fx += dx * force * 0.02;
          fy += dy * force * 0.02;
        }
        a.vx = (a.vx + fx) * 0.85;
        a.vy = (a.vy + fy) * 0.85;
      }
      for (const e of edges) {
        const s = byId.get(e.source);
        const t = byId.get(e.target);
        if (!s || !t) continue;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const target = 90;
        const force = (dist - target) * 0.01;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        s.vx += fx;
        s.vy += fy;
        t.vx -= fx;
        t.vy -= fy;
      }
      for (const n of nodes) {
        if (dragRef.current.node === n.id) continue;
        n.x += n.vx;
        n.y += n.vy;
      }

      draw(ctx);
      frame = requestAnimationFrame(tick);
    }

    function draw(context) {
      const { nodes, edges, transform } = simRef.current;
      context.clearRect(0, 0, size.w, size.h);
      context.save();
      context.translate(transform.x, transform.y);
      context.scale(transform.k, transform.k);

      const byId = new Map(nodes.map((n) => [n.id, n]));
      context.lineWidth = 1 / transform.k;
      for (const e of edges) {
        const s = byId.get(e.source);
        const t = byId.get(e.target);
        if (!s || !t) continue;
        const dim = neighbourIds && !(neighbourIds.has(e.source) && neighbourIds.has(e.target));
        context.strokeStyle = dim ? 'rgba(150,150,150,0.08)' : 'rgba(180,150,100,0.35)';
        context.beginPath();
        context.moveTo(s.x, s.y);
        context.lineTo(t.x, t.y);
        context.stroke();
      }

      for (const n of nodes) {
        const dim = neighbourIds && !neighbourIds.has(n.id);
        const r = n.id === selected ? 8 : 5.5;
        context.beginPath();
        context.arc(n.x, n.y, r / Math.sqrt(transform.k), 0, Math.PI * 2);
        context.fillStyle = dim ? 'rgba(150,150,150,0.25)' : colorFor(n.type);
        context.fill();
        if (n.id === selected) {
          context.lineWidth = 2 / transform.k;
          context.strokeStyle = '#c9a45c';
          context.stroke();
        }
      }

      context.font = `${11 / transform.k}px sans-serif`;
      context.fillStyle = 'rgba(120,120,120,0.9)';
      for (const n of nodes) {
        if (transform.k < 0.6 && n.id !== selected && !(neighbourIds && neighbourIds.has(n.id))) continue;
        context.fillText(n.label || n.id, n.x + 8 / transform.k, n.y + 3 / transform.k);
      }

      context.restore();
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [size, selected, neighbourIds]);

  function toWorld(clientX, clientY) {
    const rect = canvasRef.current.getBoundingClientRect();
    const { transform } = simRef.current;
    const x = (clientX - rect.left - transform.x) / transform.k;
    const y = (clientY - rect.top - transform.y) / transform.k;
    return { x, y };
  }

  function hitTest(x, y) {
    const { nodes } = simRef.current;
    return nodes.find((n) => (n.x - x) ** 2 + (n.y - y) ** 2 < 100);
  }

  function handlePointerDown(e) {
    const { x, y } = toWorld(e.clientX, e.clientY);
    const hit = hitTest(x, y);
    if (hit) {
      dragRef.current = { node: hit.id, panning: false, lastX: e.clientX, lastY: e.clientY };
      setSelected(hit.id);
    } else {
      dragRef.current = { node: null, panning: true, lastX: e.clientX, lastY: e.clientY };
    }
  }

  function handlePointerMove(e) {
    const { node, panning, lastX, lastY } = dragRef.current;
    if (node) {
      const { x, y } = toWorld(e.clientX, e.clientY);
      const n = simRef.current.nodes.find((nn) => nn.id === node);
      if (n) {
        n.x = x;
        n.y = y;
        n.vx = 0;
        n.vy = 0;
      }
    } else if (panning) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      simRef.current.transform.x += dx;
      simRef.current.transform.y += dy;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    }
  }

  function handlePointerUp() {
    dragRef.current = { node: null, panning: false, lastX: 0, lastY: 0 };
  }

  function handleWheel(e) {
    e.preventDefault();
    const { transform } = simRef.current;
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    transform.k = Math.min(3, Math.max(0.3, transform.k * delta));
  }

  const selectedNode = selected ? graph.nodes.find((n) => n.id === selected) : null;

  return (
    <div ref={containerRef} className={`relative rounded-xl border border-border/50 bg-card/30 overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        width={size.w}
        height={size.h}
        className="w-full block cursor-grab active:cursor-grabbing touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onWheel={handleWheel}
      />
      <div className="absolute top-3 left-3 flex flex-wrap gap-2 max-w-[70%]">
        {Object.entries(TYPE_COLORS).map(([type, color]) => (
          <span key={type} className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-muted-foreground/80 bg-background/70 backdrop-blur px-2 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            {type}
          </span>
        ))}
      </div>
      {selectedNode && (
        <div className="absolute bottom-3 right-3 max-w-xs bg-background/90 backdrop-blur border border-border/50 rounded-lg p-3 text-sm">
          <p className="font-semibold text-foreground">{selectedNode.label}</p>
          <p className="text-xs text-muted-foreground/70 mt-0.5">{selectedNode.type}</p>
        </div>
      )}
      <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-widest text-muted-foreground/50">
        Drag to move · Scroll to zoom · Click a node
      </div>
    </div>
  );
};

export default GraphExplorer;
