import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// The prerelease always has the tag "beta" and the same asset names, so the asset hashes are the state.
export default defineShard(async () => {
	const release = await getLatestRelease({ owner: 'fxsound2', repo: 'fxsound-app', kind: 'prerelease' });
	const assets = ['fxsound_setup.arm64.exe', 'fxsound_setup.exe'].map((name) => {
		const asset = release.assets.find((asset) => asset.name === name);
		if (!asset?.digest) throw new Error(`No ${name} with a digest on ${release.rawTag}`);
		return asset;
	});

	return {
		version: { source: 'product' },
		urls: () => assets.map((asset) => asset.browser_download_url),
		state: assets.map((asset) => asset.digest).join(' '),
		replace: true,
	};
});
