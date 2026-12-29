// Upstream keeps the leading "v" and the prerelease suffix in PackageVersion
// (v1.0.1-alpha), which Anthelion strips from detected versions, so use the raw tag.
export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'mlt-hub',
			repo: 'AI-Gen-Reimbursement-Docs-Release',
			kind: 'all',
		});
		const urls = release.urls().filter((url) => /\/ard-setup_[^/]+\.exe$/i.test(url));
		if (urls.length !== 1) throw new Error('Expected exactly one ard-setup exe asset');

		return { version: release.rawTag, data: { rawTag: release.rawTag, urls } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { urls } }) =>
		urls.map((url) => ({ url, overrides: { Architecture: 'x64' as const } })),
});
