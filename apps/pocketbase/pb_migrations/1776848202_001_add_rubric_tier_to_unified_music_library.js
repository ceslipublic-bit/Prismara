/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("unified_music_library");

  const existing = collection.fields.getByName("rubric_tier");
  if (existing) {
    if (existing.type === "select") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("rubric_tier"); // exists with wrong type, remove first
  }

  collection.fields.add(new SelectField({
    name: "rubric_tier",
    required: false,
    values: ["Masterpieces", "Refined Selections", "Emerging Voices", "Experimental Sounds"]
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("unified_music_library");
    collection.fields.removeByName("rubric_tier");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})