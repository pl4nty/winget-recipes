import { defineShard } from 'anthelion';
import { compareVersions } from 'anthelion/helpers';

type Release = { version: string; status: string; legacy_windows_file: string | null };

// MyDrive Suite reads its tools from this API; tool 24 is MyDrive Insight, and each release has a new asset ID.
export default defineShard(async () => {
	const response = await fetch('https://datacore.mydrive.danfoss.com/items/tools/24?fields=versions.*');
	if (!response.ok) throw new Error(`Failed to get MyDrive Insight: ${response.status}`);
	const { data }: { data: { versions: Release[] } } = await response.json();
	const release = data.versions
		.filter(({ status, legacy_windows_file }) => status === 'published' && legacy_windows_file)
		.sort((a, b) => compareVersions(b.version, a.version))[0];
	if (!release) throw new Error('No published Windows release found');

	return {
		version: release.version,
		urls: () => [`https://datacore.mydrive.danfoss.com/assets/${release.legacy_windows_file}?download`],
		releaseNotes: {
			releaseNotesUrl:
				'https://suite.mydrive.danfoss.com/content/tools?tags=iC2%20Series&category=all&id=24&lang=EN&release=open',
		},
	};
});
