/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId("site_settings");
    } catch (_) {
      collection = new Collection({
        type: "base",
        name: "site_settings",
        // Public site-wide operational settings (feature flags, banner text,
        // social links) — readable by everyone, writable only by admins.
        // Editorial content itself stays in version-controlled files.
        listRule: "",
        viewRule: "",
        createRule: "@request.auth.role = 'admin'",
        updateRule: "@request.auth.role = 'admin'",
        deleteRule: "@request.auth.role = 'admin'",
        fields: [
          { name: "key", type: "text", required: true, max: 150 },
          { name: "value", type: "json" },
          { name: "description", type: "text", max: 500 },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
        indexes: ["CREATE UNIQUE INDEX idx_site_settings_key ON site_settings (key)"],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId("site_settings");
      app.delete(collection);
    } catch (e) {
      if (e.message.includes("no rows in result set")) return;
      throw e;
    }
  },
);
