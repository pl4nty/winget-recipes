import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

// Upstream keeps the leading "v" in PackageVersion (v4.0.0-beta.12), which JSON shards always strip.
export default defineShard(async () => {
	const { rawTag } = await getLatestReleaseFromRedirect({ owner: 'IridiumIO', repo: 'CompactGUI' });
	const base = `https://github.com/IridiumIO/CompactGUI/releases/download/${rawTag}`;

	return {
		version: rawTag,
		urls: () => [
			{ url: `${base}/CompactGUI.exe`, architecture: 'x64' },
			{ url: `${base}/CompactGUI.arm64.exe`, architecture: 'arm64' },
		],
		releaseNotes: { source: 'github', owner: 'IridiumIO', repo: 'CompactGUI', tag: rawTag },
	};
});
