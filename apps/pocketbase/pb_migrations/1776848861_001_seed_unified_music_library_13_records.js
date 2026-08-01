/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("unified_music_library");

  const record0 = new Record(collection);
    record0.set("title", "The Essence of Being");
    record0.set("artist", "Philosophical Echoes");
    record0.set("album", "Metaphysical Journeys");
    record0.set("genre", "Ambient");
    record0.set("description", "A meditative exploration of existential philosophy through layered soundscapes and ethereal instrumentation");
    record0.set("cover_art_url", "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop");
    record0.set("lyrics", "In the silence between thoughts / We find the truth we sought / Being and nothingness dance / In eternal circumstance");
    record0.set("tier", "Masterpieces");
    record0.set("rubric_category", "Philosophy");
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
    record1.set("title", "Echoes of Ancient Wisdom");
    record1.set("artist", "Sophia Resonance");
    record1.set("album", "Timeless Reflections");
    record1.set("genre", "Classical");
    record1.set("description", "A classical composition inspired by ancient philosophical texts, blending traditional orchestration with modern sensibilities");
    record1.set("cover_art_url", "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop");
    record1.set("lyrics", "Whispers of the ancients call / Through corridors of time / Each note a truth untold / Each measure sublime");
    record1.set("tier", "Masterpieces");
    record1.set("rubric_category", "Philosophy");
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
    record2.set("title", "Cultural Tapestry");
    record2.set("artist", "Global Voices Collective");
    record2.set("album", "World Rhythms");
    record2.set("genre", "World Fusion");
    record2.set("description", "A vibrant fusion of traditional instruments from five continents, celebrating cultural diversity and interconnectedness");
    record2.set("cover_art_url", "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=400&fit=crop");
    record2.set("lyrics", "From east to west the rhythms blend / Ancient songs that never end / Drums and strings in harmony / Voices singing wild and free");
    record2.set("tier", "Masterpieces");
    record2.set("rubric_category", "Culture");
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
    record3.set("title", "Canvas of Sound");
    record3.set("artist", "Artistic Expressions");
    record3.set("album", "Visual Harmonies");
    record3.set("genre", "Experimental Jazz");
    record3.set("description", "An avant-garde jazz piece that translates visual art concepts into sonic landscapes, pushing boundaries of musical expression");
    record3.set("cover_art_url", "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop");
    record3.set("lyrics", "Colors bleeding into notes / Abstract thoughts in floating boats / Brushstrokes made of melody / Painting possibility");
    record3.set("tier", "Masterpieces");
    record3.set("rubric_category", "Arts");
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
    record4.set("title", "Heritage Voices");
    record4.set("artist", "Tradition Keepers");
    record4.set("album", "Stories Untold");
    record4.set("genre", "Folk");
    record4.set("description", "Authentic folk music preserving oral traditions and cultural narratives passed down through generations");
    record4.set("cover_art_url", "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop");
    record4.set("lyrics", "My grandmother sang this song / Passed it down so strong / Through the years it traveled far / Like a guiding star");
    record4.set("tier", "Refined Selections");
    record4.set("rubric_category", "Culture");
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record5 = new Record(collection);
    record5.set("title", "Cosmic Frequencies");
    record5.set("artist", "Dr. Stellar");
    record5.set("album", "Universe in Sound");
    record5.set("genre", "Ambient Electronic");
    record5.set("description", "A scientifically-inspired composition based on the frequencies of celestial bodies and quantum phenomena");
    record5.set("cover_art_url", "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop");
    record5.set("lyrics", "Atoms vibrate in the void / Waves of light that cannot be destroyed / Quantum states in superposition / Cosmic mathematical vision");
    record5.set("tier", "Refined Selections");
    record5.set("rubric_category", "Science");
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record6 = new Record(collection);
    record6.set("title", "Evolution Echo");
    record6.set("artist", "Natures Rhythm");
    record6.set("album", "Biological Symphonies");
    record6.set("genre", "Orchestral");
    record6.set("description", "An orchestral work inspired by evolutionary biology, depicting the journey of life from single cells to complex organisms");
    record6.set("cover_art_url", "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop");
    record6.set("lyrics", "From the primordial soup we rise / Life adapts and multiplies / DNA spirals through the ages / Writing natures ancient pages");
    record6.set("tier", "Refined Selections");
    record6.set("rubric_category", "Science");
  try {
    app.save(record6);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record7 = new Record(collection);
    record7.set("title", "Chromatic Dreams");
    record7.set("artist", "Luna Palette");
    record7.set("album", "Synesthetic Journey");
    record7.set("genre", "Electronic");
    record7.set("description", "An electronic composition exploring synesthesia, where colors inspire musical tones and rhythms");
    record7.set("cover_art_url", "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop");
    record7.set("lyrics", "Violet hums in minor key / Crimson dances wild and free / Golden light in major thirds / Painting music without words");
    record7.set("tier", "Emerging Voices");
    record7.set("rubric_category", "Arts");
  try {
    app.save(record7);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record8 = new Record(collection);
    record8.set("title", "Ritual Echoes");
    record8.set("artist", "Sacred Soundscapes");
    record8.set("album", "Ceremonial Frequencies");
    record8.set("genre", "Ambient World");
    record8.set("description", "A meditative composition incorporating traditional ceremonial instruments and chants from various cultures, creating a universal spiritual experience");
    record8.set("cover_art_url", "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop");
    record8.set("lyrics", "Sacred sounds across the land / Voices joining hand in hand / Ceremonies old and new / Connecting me and you");
    record8.set("tier", "Emerging Voices");
    record8.set("rubric_category", "Culture");
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record9 = new Record(collection);
    record9.set("title", "Quantum Uncertainty");
    record9.set("artist", "Paradox Engine");
    record9.set("album", "Impossible Geometries");
    record9.set("genre", "Experimental Electronic");
    record9.set("description", "A challenging sonic exploration of quantum mechanics principles, featuring non-linear structures and unpredictable harmonic progressions");
    record9.set("cover_art_url", "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop");
    record9.set("lyrics", "Superposition of all states / Probability creates our fates / Observation changes all / Listening to the quantum call");
    record9.set("tier", "Emerging Voices");
    record9.set("rubric_category", "Science");
  try {
    app.save(record9);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record10 = new Record(collection);
    record10.set("title", "Paradox of Existence");
    record10.set("artist", "Philosophical Noise");
    record10.set("album", "Contradictions");
    record10.set("genre", "Noise Art");
    record10.set("description", "A provocative noise composition exploring logical paradoxes and contradictions inherent in human existence and consciousness");
    record10.set("cover_art_url", "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=400&fit=crop");
    record10.set("lyrics", "I am and I am not / Thinking thoughts that cannot be caught / Being and becoming blend / Where does the self begin and end");
    record10.set("tier", "Experimental Sounds");
    record10.set("rubric_category", "Philosophy");
  try {
    app.save(record10);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record11 = new Record(collection);
    record11.set("title", "Fractured Realities");
    record11.set("artist", "Glitch Collective");
    record11.set("album", "Digital Decay");
    record11.set("genre", "Glitch Hop");
    record11.set("description", "An experimental piece using digital artifacts and glitches as musical elements, exploring the beauty in technological imperfection");
    record11.set("cover_art_url", "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop");
    record11.set("lyrics", "Pixels breaking into sound / Errors beautiful and profound / Glitches dancing in the code / Digital paths we have never trod");
    record11.set("tier", "Experimental Sounds");
    record11.set("rubric_category", "Arts");
  try {
    app.save(record11);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record12 = new Record(collection);
    record12.set("title", "Singularity Hymn");
    record12.set("artist", "Cosmic Theorists");
    record12.set("album", "Beyond Dimensions");
    record12.set("genre", "Ambient Experimental");
    record12.set("description", "An avant-garde composition inspired by theoretical physics and the concept of technological singularity, blending organic and synthetic sounds");
    record12.set("cover_art_url", "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop");
    record12.set("lyrics", "At the edge of infinity / Where science meets divinity / Singularity approaches near / The future crystallizes here");
    record12.set("tier", "Experimental Sounds");
    record12.set("rubric_category", "Science");
  try {
    app.save(record12);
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