// Upstream writes PackageVersion with a lowercase "v" (v1.0.0) for tags like V1.0.0; JSON shards always strip it.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'Buffer124',
			repo: 'netscan-pro',
		});
		const {
			groups: [version],
		} = Anthelion.match(rawTag, /^v(\d+(?:\.\d+)+)$/i, `Unexpected netscan-pro tag ${rawTag}`);

		return { version: `v${version}`, data: { rawTag, version } };
	},
	version: ({ data: { version } }) => `v${version}`,
	urls: ({ data: { rawTag } }) => [
		`https://github.com/Buffer124/netscan-pro/releases/download/${rawTag}/NetScanPro.exe`,
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'Buffer124',
		repo: 'netscan-pro',
		tag: rawTag,
	}),
});
