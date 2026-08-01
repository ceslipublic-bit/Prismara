import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';

export const downloadTrack = async (track, format = 'mp3') => {
  try {
    console.log(`[DownloadTrack] 1. Initial download request logged with track ID: ${track?.id} and file URL: ${track?.file_url}, format: ${format}`);
    
    if (!track) {
      throw new Error("No track provided");
    }
    
    // Resolve correct URL - FIXED: getUrl -> getURL
    let fileUrl = track.file_url;
    if (!fileUrl && track.file) {
      fileUrl = pb.files.getURL(track, track.file);
    }
    
    console.log(`[DownloadTrack] 2. File URL resolution from PocketBase logged: ${fileUrl}`);
    
    if (!fileUrl) {
      throw new Error("No file URL available for this track");
    }

    const title = track.title || 'Unknown_Title';
    const artist = track.artist || 'Unknown_Artist';
    const filename = `${title} - ${artist}.${format}`.replace(/[/\\?%*:|"<>]/g, '-');

    let blob;

    // PRIMARY FETCH ATTEMPT
    try {
      const response = await fetch(fileUrl);
      console.log(`[DownloadTrack] 3. Fetch HTTP response status logged: ${response.status} ${response.statusText}`);
      
      if (!response.ok) {
        throw new Error(`Primary fetch HTTP error: ${response.status}`);
      }
      
      blob = await response.blob();
      console.log(`[DownloadTrack] 4. Blob size after fetch logged in bytes: ${blob.size}`);
      console.log(`[DownloadTrack] 5. Blob type verification logged: ${blob.type}`);
      
    } catch (primaryError) {
      // FALLBACK MECHANIC
      console.log(`[DownloadTrack] 6. Fallback trigger decision logged (if primary fetch fails): ${primaryError.message}`);
      
      const separator = fileUrl.includes('?') ? '&' : '?';
      const fallbackUrl = `${fileUrl}${separator}download=1&format=${format}`;
      console.log(`[DownloadTrack] 7. Fallback URL construction with ?download=1 parameter logged: ${fallbackUrl}`);
      
      console.log("[DownloadTrack] 8. Fallback fetch initiated logged");
      const fallbackResponse = await fetch(fallbackUrl);
      console.log(`[DownloadTrack] 9. Fallback response status logged: ${fallbackResponse.status} ${fallbackResponse.statusText}`);
      
      if (!fallbackResponse.ok) {
        throw new Error(`Fallback fetch HTTP error: ${fallbackResponse.status}`);
      }
      
      blob = await fallbackResponse.blob();
      console.log(`[DownloadTrack] 10. Fallback blob size logged: ${blob.size}`);
    }

    // SUCCESSFUL BLOB HANDLING (Reaches here via primary or fallback success)
    console.log("[DownloadTrack] 11. Blob-to-URL conversion logged");
    const blobUrl = window.URL.createObjectURL(blob);

    console.log("[DownloadTrack] 12. Click event creation and dispatch logged");
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    
    // Trigger synchronous download
    a.click();

    // Cleanup memory
    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl);
      document.body.removeChild(a);
    }, 500);

    console.log(`[DownloadTrack] 13. Download completion or error logged with final status: SUCCESS`);
    return true;
    
  } catch (error) {
    console.error(`[DownloadTrack] 13. Download completion or error logged with final status: ERROR - ${error.message}`);
    console.error("Full error context:", error);
    toast.error("Download failed. Please check your connection or contact support.");
    throw error;
  }
};