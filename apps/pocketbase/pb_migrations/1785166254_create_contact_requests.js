/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId("contact_requests");
    } catch (_) {
      collection = new Collection({
        type: "base",
        name: "contact_requests",
        // Public form submission (anonymous), nobody can list/read except admin.
        listRule: "@request.auth.role = 'admin'",
        viewRule: "@request.auth.role = 'admin'",
        createRule: "",
        updateRule: "@request.auth.role = 'admin'",
        deleteRule: "@request.auth.role = 'admin'",
        fields: [
          { name: "name", type: "text", required: true, max: 200 },
          { name: "email", type: "email", required: true },
          { name: "subject", type: "text", max: 300 },
          { name: "message", type: "text", required: true, max: 5000 },
          {
            name: "status",
            type: "select",
            maxSelect: 1,
            values: ["new", "read", "resolved"],
          },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
        indexes: ["CREATE INDEX idx_contact_requests_status ON contact_requests (status)"],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId("contact_requests");
      app.delete(collection);
    } catch (e) {
      if (e.message.includes("no rows in result set")) return;
      throw e;
    }
  },
);
