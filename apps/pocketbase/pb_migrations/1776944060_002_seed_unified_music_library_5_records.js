/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("unified_music_library");

  const record0 = new Record(collection);
    record0.set("title", "Midnight Echo");
    record0.set("artist", "Luna Waves");
    record0.set("album", "Nocturne Sessions");
    record0.set("genre", "Ambient");
    record0.set("description", "A haunting ambient track with ethereal vocals and atmospheric synths");
    record0.set("cover_art_url", "https://example.com/midnight-echo.jpg");
    record0.set("lyrics", "[00:05.00]In the silence of the night\n[00:12.50]Stars are dancing out of sight\n[00:20.00]Whispers echo through the dark\n[00:27.50]Finding light within the spark\n[00:35.00]Midnight calls to those who dream\n[00:42.50]Nothing's ever what it seems\n[00:50.00]In the echo of the soul\n[00:57.50]We become completely whole");
    record0.set("tier", "Refined Selections");
    record0.set("rubric_category", "Arts");
    record0.set("userId", "test_user_001");
    record0.set("price", 2.99);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("title", "Urban Pulse");
    record1.set("artist", "Neon Collective");
    record1.set("album", "City Lights");
    record1.set("genre", "Electronic");
    record1.set("description", "High-energy electronic track with driving beats and synth melodies");
    record1.set("cover_art_url", "https://example.com/urban-pulse.jpg");
    record1.set("lyrics", "[00:08.00]Neon signs light up the street\n[00:16.00]Rhythm pounding to the beat\n[00:24.00]City never sleeps at night\n[00:32.00]Electric energy burning bright\n[00:40.00]Pulse of life in every sound\n[00:48.00]Moving fast across the ground\n[00:56.00]Urban jungle calls to me\n[01:04.00]Dancing wild and running free");
    record1.set("tier", "Emerging Voices");
    record1.set("rubric_category", "Culture");
    record1.set("userId", "test_user_002");
    record1.set("price", 1.99);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("title", "Philosophical Wanderer");
    record2.set("artist", "The Thinkers");
    record2.set("album", "Reflections");
    record2.set("genre", "Indie Folk");
    record2.set("description", "Introspective folk song exploring existential themes and human connection");
    record2.set("cover_art_url", "https://example.com/philosophical-wanderer.jpg");
    record2.set("lyrics", "[00:10.00]What is truth in this world we see\n[00:18.00]Questions echo endlessly\n[00:26.00]Walking paths of thought and time\n[00:34.00]Seeking meaning in the rhyme\n[00:42.00]Who are we beneath the skin\n[00:50.00]Where does the journey begin\n[00:58.00]In the silence we will find\n[01:06.00]Peace within the wandering mind");
    record2.set("tier", "Masterpieces");
    record2.set("rubric_category", "Philosophy");
    record2.set("userId", "test_user_003");
    record2.set("price", 3.99);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("title", "Scientific Breakthrough");
    record3.set("artist", "Dr. Harmony");
    record3.set("album", "Lab Sessions");
    record3.set("genre", "Experimental");
    record3.set("description", "Experimental piece blending scientific concepts with musical innovation");
    record3.set("cover_art_url", "https://example.com/scientific-breakthrough.jpg");
    record3.set("lyrics", "[00:12.00]Atoms dancing in the void\n[00:20.00]Energy cannot be destroyed\n[00:28.00]Waves and particles collide\n[00:36.00]In the quantum realm we ride\n[00:44.00]Eureka moments in the night\n[00:52.00]Understanding brings the light\n[01:00.00]Science sings a cosmic song\n[01:08.00]To this universe we belong");
    record3.set("tier", "Experimental Sounds");
    record3.set("rubric_category", "Science");
    record3.set("userId", "test_user_004");
    record3.set("price", 2.49);
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("title", "User Creation Test");
    record4.set("artist", "Test Artist");
    record4.set("album", "Test Album");
    record4.set("genre", "Test Genre");
    record4.set("description", "Sample track for testing user-uploaded content");
    record4.set("lyrics", "[00:15.00]This is a test track\n[00:25.00]With synchronized lyrics\n[00:35.00]For testing the sync feature\n[00:45.00]In the music library\n[00:55.00]Enjoy the experience");
    record4.set("tier", "User-Uploaded");
    record4.set("rubric_category", "None");
    record4.set("userId", "test_user_005");
    record4.set("price", 0.99);
  try {
    app.save(record4);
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