import { defineShard } from 'anthelion';

// Imagination publishes PVRCarbon as PVRCarbonSetup-<year>_R<n>.msi on its CDN, and no page links
// the current file. Use the newest release that exists; its version is read from the MSI.
export default defineShard(async () => {
	const thisYear = new Date().getUTCFullYear();
	for (const year of [thisYear, thisYear - 1]) {
		for (const release of [4, 3, 2, 1]) {
			const url = `https://cdn.imgtec.com/sdk/OFFLINE/PVRCarbonSetup-${year}_R${release}.msi`;
			const response = await fetch(url, { method: 'HEAD' });
			// The CDN answers 403 for files that do not exist.
			if (response.status === 403 || response.status === 404) continue;
			if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
			const etag = response.headers.get('etag') ?? response.headers.get('last-modified') ?? '';
			return {
				version: { source: 'display' },
				urls: () => [url],
				state: `${url} ${etag}`,
				releaseNotes: {
					releaseNotesUrl: 'https://developer.imaginationtech.com/downloads/latest-release-notes/#pvrcarbon',
				},
				replace: true,
			};
		}
	}
	throw new Error('No PVRCarbon MSI found for this year or last year');
});
