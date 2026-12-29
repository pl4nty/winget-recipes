// The asset name ends in a commit hash, and the zip holds an x64 build.
export default defineShard({
	strategy: async () => {
		const { version, rawTag, urls } = await Anthelion.getLatestRelease({
			owner: 'antangelo',
			repo: 'xdvdfs',
			useLatestEndpoint: true,
			assetRegex: /^xdvdfs-windows-[0-9a-f]+\.zip$/i,
		});
		const [url] = urls();
		if (!url) throw new Error(`No Windows zip found in ${rawTag}`);

		return { version, data: { url, rawTag } };
	},
	urls: ({ data: { url } }) => [{ url, overrides: { Architecture: 'x64' } }],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'antangelo',
		repo: 'xdvdfs',
		tag: rawTag,
	}),
});
