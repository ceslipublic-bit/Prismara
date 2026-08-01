/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId("community_profiles");
    } catch (_) {
      const users = app.findCollectionByNameOrId("users");
      collection = new Collection({
        type: "base",
        name: "community_profiles",
        // Hybrid entity: the canonical "author" identity (e.g. Cesli Vane)
        // lives as a literal string in editorialContent.js. This collection
        // is the OPERATIONAL extension — a public profile card for network
        // members/collaborators — linked 1:1 to a PocketBase user account.
        // Public read (directory), owner-only write.
        listRule: "",
        viewRule: "",
        createRule: "@request.auth.id != '' && @request.auth.id = @request.body.owner",
        updateRule: "@request.auth.id != '' && @request.auth.id = owner",
        deleteRule: "@request.auth.id != '' && @request.auth.id = owner",
        fields: [
          {
            name: "owner",
            type: "relation",
            required: true,
            maxSelect: 1,
            collectionId: users.id,
            cascadeDelete: true,
          },
          { name: "display_name", type: "text", max: 200 },
          { name: "bio", type: "text", max: 2000 },
          {
            name: "role_in_community",
            type: "select",
            maxSelect: 1,
            values: ["listener", "collaborator", "broadcaster", "partner"],
          },
          { name: "website_url", type: "url" },
          { name: "social_links", type: "json" },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
        indexes: [
          "CREATE UNIQUE INDEX idx_community_profiles_owner ON community_profiles (owner)",
        ],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId("community_profiles");
      app.delete(collection);
    } catch (e) {
      if (e.message.includes("no rows in result set")) return;
      throw e;
    }
  },
);
