export default {
	// Release tags are major.minor (v2.1); the package version is the full build
	// number in the msi name (winfsp-2.1.25156.msi), so read it from the asset.
	'WinFsp.WinFsp': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'winfsp',
				repo: 'winfsp',
				kind: 'stable',
			});
			const urls = release.urls().filter((url) => /\/winfsp-\d+(?:\.\d+)+\.msi$/i.test(url));
			if (urls.length !== 1) throw new Error('Expected exactly one winfsp msi asset');

			const {
				groups: [version],
			} = Anthelion.match(urls[0]!, /winfsp-(\d+(?:\.\d+)+)\.msi$/i);

			return { version, data: { urls, release } };
		},
		urls: ({ data: { urls } }) => urls,
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'winfsp',
			repo: 'winfsp',
			tag: release.rawTag,
		}),
	}),
	// Beta tags such as v2.1B2 differ from the package version, which is the MSI's build number.
	'WinFsp.WinFsp.Beta': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'winfsp',
				repo: 'winfsp',
				kind: 'prerelease',
				assetRegex: /^winfsp-\d+(?:\.\d+)+\.msi$/i,
			});
			const [url] = release.urls();
			const {
				groups: [version],
			} = Anthelion.match(
				url,
				/winfsp-(\d+(?:\.\d+)+)\.msi$/i,
				`No WinFsp MSI in ${release.rawTag}`,
			);

			return { version, data: { url } };
		},
		urls: ({ data: { url } }) => [url!],
	}),
};
