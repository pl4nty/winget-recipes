// Upstream versions keep the tag's leading v, which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'Qinjingxue',
			repo: 'Sunpack',
		});
		const base = `https://github.com/Qinjingxue/Sunpack/releases/download/${rawTag}`;

		return { version: rawTag, data: { base, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base, rawTag } }) => [
		`${base}/sunpack-windows-x64-${rawTag}-setup.exe`,
		`${base}/sunpack-windows-arm64-${rawTag}-setup.exe`,
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'Qinjingxue',
		repo: 'Sunpack',
		tag: rawTag,
	}),
});
