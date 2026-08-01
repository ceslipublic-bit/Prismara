/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("unified_music_library");

  const existing = collection.fields.getByName("price_per_track");
  if (existing) {
    if (existing.type === "number") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("price_per_track"); // exists with wrong type, remove first
  }

  collection.fields.add(new NumberField({
    name: "price_per_track",
    required: false,
    min: 0.01
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("unified_music_library");
    collection.fields.removeByName("price_per_track");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})