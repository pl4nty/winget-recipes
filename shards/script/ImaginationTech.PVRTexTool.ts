import { defineShard } from 'anthelion';

// Imagination publishes PVRTexTool as PVRTexToolSetup-<year>_R<n>.msi on its CDN, but no page
// links the current file and not every SDK release re-uploads the tool. Look for the newest
// MSI from this year's releases backwards; its version is read from the MSI.
export default defineShard(async () => {
	const year = new Date().getUTCFullYear();
	for (const y of [year, year - 1]) {
		for (const r of [4, 3, 2, 1]) {
			const url = `https://cdn.imgtec.com/sdk/OFFLINE/PVRTexToolSetup-${y}_R${r}.msi`;
			const response = await fetch(url, { method: 'HEAD' });
			// The CDN answers 403 for files that do not exist.
			if (response.status === 403 || response.status === 404) continue;
			if (!response.ok) throw new Error(`${url} returned ${response.status}`);
			const etag = response.headers.get('etag') ?? response.headers.get('last-modified') ?? '';
			return {
				version: { source: 'display' },
				urls: () => [url],
				state: `${url} ${etag}`,
				releaseNotes: {
					releaseNotesUrl: 'https://developer.imaginationtech.com/downloads/latest-release-notes/#pvrtextool',
				},
				replace: true,
			};
		}
	}
	throw new Error('No PVRTexTool MSI found for this year or last year');
});
