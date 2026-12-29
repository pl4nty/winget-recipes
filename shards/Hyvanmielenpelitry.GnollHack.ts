// Tags (4.3.0-35) and installer metadata (3.35+<commit>) differ from PackageVersion, which upstream takes from the
// MSIX asset name without its trailing .0 (GnollHackM_3.35.435.0_x64.msix is 3.35.435).
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'hyvanmielenpelit',
			repo: 'GnollHack',
			useLatestEndpoint: true,
		});
		const regex = /^GnollHackM_(\d+\.\d+\.\d+)\.0_x64\.msix$/i;
		const asset = release.assets.find((a) => regex.test(a.name));
		if (!asset) throw new Error('No GnollHackM x64 MSIX asset on the latest release');

		return { version: regex.exec(asset.name)![1]!, data: { asset, release } };
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'hyvanmielenpelit',
		repo: 'GnollHack',
		tag: release.rawTag,
	}),
});
