import pb from '@/lib/pocketbaseClient';

export const migrateTracksToMusicLibrary = async () => {
  const report = {
    premiumMigrated: 0,
    userMigrated: 0,
    liveMigrated: 0,
    errors: []
  };

  console.log('[Migration] Starting migration to music_library...');

  try {
    // 1. Migrate Premium Music
    try {
      const premiumTracks = await pb.collection('premium_music').getFullList({ $autoCancel: false });
      for (const track of premiumTracks) {
        try {
          await pb.collection('music_library').create({
            title: track.title,
            artist: track.artist,
            album: track.album,
            genre: track.genre,
            description: track.description,
            tier: track.rubric_tier || 'Masterpieces',
            cover_art_url: track.cover_art_url,
            lyrics: track.lyrics,
            // Note: Files cannot be directly copied via API without downloading/uploading.
            // For a true migration, files would need to be re-uploaded or handled server-side.
            // This creates the metadata record.
          }, { $autoCancel: false });
          report.premiumMigrated++;
        } catch (err) {
          report.errors.push(`Failed to migrate premium track ${track.id}: ${err.message}`);
        }
      }
    } catch (err) {
      console.warn('[Migration] Could not fetch premium_music', err);
    }

    // 2. Migrate User Music
    try {
      const userTracks = await pb.collection('user_music').getFullList({ $autoCancel: false });
      for (const track of userTracks) {
        try {
          await pb.collection('music_library').create({
            title: track.title,
            artist: track.artist,
            album: track.album,
            genre: track.genre,
            description: track.description,
            tier: 'User-Uploaded',
            userId: track.userId,
            cover_art_url: track.cover_art_url,
            lyrics: track.lyrics,
          }, { $autoCancel: false });
          report.userMigrated++;
        } catch (err) {
          report.errors.push(`Failed to migrate user track ${track.id}: ${err.message}`);
        }
      }
    } catch (err) {
      console.warn('[Migration] Could not fetch user_music', err);
    }

    // 3. Migrate Live Sessions
    try {
      const liveSessions = await pb.collection('live_sessions').getFullList({ $autoCancel: false });
      for (const session of liveSessions) {
        try {
          await pb.collection('music_library').create({
            title: session.title,
            artist: 'Live Transmission',
            description: session.description,
            tier: 'Live-Session',
            cover_art_url: session.streamUrl, // Storing streamUrl in cover_art_url as fallback
          }, { $autoCancel: false });
          report.liveMigrated++;
        } catch (err) {
          report.errors.push(`Failed to migrate live session ${session.id}: ${err.message}`);
        }
      }
    } catch (err) {
      console.warn('[Migration] Could not fetch live_sessions', err);
    }

    console.log('[Migration] Completed:', report);
    return report;
  } catch (error) {
    console.error('[Migration] Fatal error during migration:', error);
    report.errors.push(`Fatal error: ${error.message}`);
    return report;
  }
};