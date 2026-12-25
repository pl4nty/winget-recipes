import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The tag (v1.0.0-rc1) lacks the build number of the installer (1.0.0.39). komac detects
// the setup as x86, but winget-pkgs lists the same file as x64.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'Kittyfisto',
		repo: 'Tailviewer',
		assetRegex: String.raw`^Tailviewer-setup-[\d.]+\.exe$`,
	});

	return {
		version: { source: 'product' },
		urls: () => release.urls().map((url) => ({ url, architecture: 'x64' as const })),
	};
});
