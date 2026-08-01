/// <reference path="../pb_data/types.d.ts" />

migrate(
  (app) => {
    let collection;
    try {
      collection = app.findCollectionByNameOrId("audio_play_events");
    } catch (_) {
      collection = new Collection({
        type: "base",
        name: "audio_play_events",
        // Analytics events for tracks in unified_music_library. Referenced by
        // text id (matches existing track_id pattern in purchases/donations),
        // not a relation, so analytics never blocks on schema coupling.
        listRule: "@request.auth.role = 'admin'",
        viewRule: "@request.auth.role = 'admin'",
        createRule: "",
        updateRule: null,
        deleteRule: "@request.auth.role = 'admin'",
        fields: [
          { name: "track_id", type: "text", required: true, max: 50 },
          { name: "session_id", type: "text", max: 100 },
          { name: "user_id", type: "text", max: 50 },
          { name: "duration_played", type: "number", min: 0 },
          { name: "completed", type: "bool" },
          { name: "created", type: "autodate", onCreate: true, onUpdate: false },
          { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
        ],
        indexes: ["CREATE INDEX idx_audio_play_events_track_id ON audio_play_events (track_id)"],
      });
      app.save(collection);
    }
  },
  (app) => {
    try {
      const collection = app.findCollectionByNameOrId("audio_play_events");
      app.delete(collection);
    } catch (e) {
      if (e.message.includes("no rows in result set")) return;
      throw e;
    }
  },
);
