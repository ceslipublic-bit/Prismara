/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("backup_manifest");

  const record0 = new Record(collection);
    record0.set("manifest_version", 1);
    record0.set("total_records", 0);
    record0.set("total_files", 0);
    record0.set("test_data_count", 0);
    record0.set("live_data_count", 0);
    record0.set("protected_records_count", 0);
    record0.set("protected_files_count", 0);
    record0.set("manifest_data", "{\"schema_version\": \"1.0\", \"collections\": [\"unified_music_library\", \"protected_records\", \"protected_files\", \"backup_manifest\"], \"unified_music_library_fields\": [\"id\", \"title\", \"artist\", \"album\", \"genre\", \"description\", \"file\", \"cover_art_url\", \"artwork\", \"lyrics\", \"tier\", \"rubric_category\", \"userId\", \"uploadedAt\", \"price\", \"rubric_tier\"], \"file_fields\": [\"file\", \"artwork\"], \"tier_values\": [\"Masterpieces\", \"Refined Selections\", \"Emerging Voices\", \"Experimental Sounds\", \"User-Uploaded\", \"Live-Session\"], \"rubric_category_values\": [\"Philosophy\", \"Culture\", \"Arts\", \"Science\", \"None\"], \"access_rules\": {\"listRule\": \"public\", \"viewRule\": \"public\", \"createRule\": \"authenticated\", \"updateRule\": \"owner_or_admin\", \"deleteRule\": \"owner_or_admin\"}, \"audit_timestamp\": \"2025-01-21T00:00:00Z\", \"status\": \"initialized\"}");
    record0.set("created_at", "2025-01-21");
    record0.set("notes", "Initial backup manifest created. Schema documented and audit collections initialized. Ready to protect existing music library records.");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})