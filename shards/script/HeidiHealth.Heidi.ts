import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';
import ky from 'ky';

// The latest links redirect to a fixed asset per release, whose filename has the version.
export default defineShard(async () => {
	const assets = await Promise.all(
		['nsis-x86_64', 'wix-x86_64'].map(async (platform) => {
			const latest = `https://cdn.crabnebula.app/download/heidi-scribe/scribe/latest/platform/${platform}`;
			const { headers } = await ky.head(latest, { redirect: 'manual', throwHttpErrors: false });
			const url = headers.get('location');
			if (!url) {
				throw new Error(`No redirect found for ${latest}`);
			}

			const asset = await ky.head(url);
			const { groups } = match(
				asset.headers.get('content-disposition'),
				/filename="Heidi_(\d+(?:\.\d+)+)_x64/,
				'No versioned filename in Content-Disposition',
			);
			return { url, version: groups[0]! };
		}),
	);

	const version = assets[0]!.version;
	if (assets.some((asset) => asset.version !== version)) {
		throw new Error('Heidi installers have different versions');
	}

	return {
		version,
		urls: () => assets.map(({ url }) => ({ url, architecture: 'x64' as const })),
		releaseNotes: { releaseNotesUrl: 'https://www.heidihealth.com/en-us/progress-notes' },
	};
});
