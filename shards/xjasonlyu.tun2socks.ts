// Upstream keeps the leading "v" in PackageVersion (v2.7.0), which Anthelion strips from detected versions.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'xjasonlyu',
			repo: 'tun2socks',
		});
		const base = `https://github.com/xjasonlyu/tun2socks/releases/download/${rawTag}`;

		return { version: rawTag, data: { base, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base } }) =>
		['386', 'amd64', 'arm64'].map((arch) => `${base}/tun2socks-windows-${arch}.zip`),
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'xjasonlyu',
		repo: 'tun2socks',
		tag: rawTag,
	}),
});
