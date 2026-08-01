/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("music_library");
  const field = collection.fields.getByName("file");
  field.maxSize = 104857600;
  field.mimeTypes = ["audio/mpeg", "audio/mp4", "audio/wav", "audio/flac", "video/mp4"];
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("music_library");
  const field = collection.fields.getByName("file");
  if (!field) { console.log("Field not found, skipping revert"); return; }
  field.maxSize = 20971520;
  field.mimeTypes = ["audio/mpeg", "audio/wav", "audio/flac", "video/mp4"];
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection or field not found, skipping revert");
      return;
    }
    throw e;
  }
})