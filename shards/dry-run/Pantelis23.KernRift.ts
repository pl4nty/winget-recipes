// Upstream keeps the leading v in PackageVersion (v2.10.0), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'Heniokhos-Systems',
			repo: 'KernRift',
		});
		const base = `https://github.com/Heniokhos-Systems/KernRift/releases/download/${rawTag}`;

		return { version: rawTag, data: { base, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base } }) => [`${base}/krc-windows-x86_64.zip`, `${base}/krc-windows-arm64.zip`],
	releaseNotes: ({ data: { rawTag } }) => ({
		releaseNotesUrl: `https://github.com/Heniokhos-Systems/KernRift/releases/tag/${rawTag}`,
	}),
});
