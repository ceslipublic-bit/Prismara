/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  console.log("Purchase record created successfully");
  console.log("Purchase ID: " + e.record.id);
  console.log("Track ID: " + e.record.get("track_id"));
  console.log("User Email: " + e.record.get("email"));
  console.log("Amount: " + e.record.get("amount") + " " + e.record.get("currency"));
  e.next();
}, "purchases");