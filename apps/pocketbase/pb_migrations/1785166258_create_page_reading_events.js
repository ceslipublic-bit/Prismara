/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId("page_reading_events");
    } catch (_) {
      collection = new Collection({
        type: "base",
        name: "page_reading_events",
        // Reading analytics keyed by the canonical editorial slug (see
        // apps/web/src/content/editorialContent.js). This is the sync point
        // between file-based editorial knowledge and PocketBase operational
        // data: the slug is the join key, never a foreign key/relation, so
        // editorial pages keep rendering with zero PocketBase dependency.
        listRule: "@request.auth.role = 'admin'",
        viewRule: "@request.auth.role = 'admin'",
        createRule: "",
        updateRule: null,
        deleteRule: "@request.auth.role = 'admin'",
        fields: [
          { name: "page_slug", type: "text", required: true, max: 100 },
          { name: "session_id", type: "text", max: 100 },
          { name: "duration_seconds", type: "number", min: 0 },
          { name: "language", type: "text", max: 10 },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
        indexes: [
          "CREATE INDEX idx_page_reading_events_slug ON page_reading_events (page_slug)",
        ],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId("page_reading_events");
      app.delete(collection);
    } catch (e) {
      if (e.message.includes("no rows in result set")) return;
      throw e;
    }
  },
);
