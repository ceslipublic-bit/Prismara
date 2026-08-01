import pb from '@/lib/pocketbaseClient';

export const auditAllTracks = async () => {
  const report = {
    totalTracks: 0,
    validTracks: 0,
    brokenTracks: 0,
    missingFiles: 0,
    formatDistribution: {},
    errors: []
  };

  try {
    const tracks = await pb.collection('music_library').getFullList({
      $autoCancel: false
    });

    report.totalTracks = tracks.length;

    for (const track of tracks) {
      let isValid = true;
      const trackErrors = [];

      // Check file existence
      if (!track.file && !track.cover_art_url) {
        isValid = false;
        report.missingFiles++;
        trackErrors.push('No file or stream URL provided');
      } else if (track.file) {
        const fileUrl = pb.files.getUrl(track, track.file);
        if (!fileUrl) {
          isValid = false;
          report.missingFiles++;
          trackErrors.push('Failed to generate file URL');
        } else {
          // Track format distribution
          const ext = track.file.split('.').pop().toLowerCase();
          report.formatDistribution[ext] = (report.formatDistribution[ext] || 0) + 1;
        }
      }

      // Check tier references
      const validTiers = ['Masterpieces', 'Refined Selections', 'Emerging Voices', 'Experimental Sounds', 'User-Uploaded', 'Live-Session'];
      if (track.tier && !validTiers.includes(track.tier)) {
        isValid = false;
        trackErrors.push(`Invalid tier reference: ${track.tier}`);
      }

      // Check rubric category references
      const validCategories = ['Philosophy', 'Culture', 'Arts', 'Science', 'None', ''];
      if (track.rubric_category && !validCategories.includes(track.rubric_category)) {
        isValid = false;
        trackErrors.push(`Invalid rubric category: ${track.rubric_category}`);
      }

      // Validate user-uploaded tracks
      if (track.tier === 'User-Uploaded' && !track.userId) {
        isValid = false;
        trackErrors.push('User-Uploaded track missing userId');
      }

      if (isValid) {
        report.validTracks++;
      } else {
        report.brokenTracks++;
        report.errors.push({
          trackId: track.id,
          title: track.title,
          issues: trackErrors
        });
        console.warn(`[Audit] Broken track ${track.id} (${track.title}):`, trackErrors);
      }
    }

    return report;
  } catch (error) {
    console.error('[Audit] Failed to audit tracks:', error);
    report.errors.push({ type: 'Network/Fetch Error', message: error.message });
    return report;
  }
};