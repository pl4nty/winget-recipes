// Package versions keep the leading "v" (v0.2.0).
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'gptscript-ai',
			repo: 'clio',
		});
		const base = `https://github.com/gptscript-ai/clio/releases/download/${rawTag}/clio_${rawTag}_windows`;

		return { version: rawTag, data: { base, rawTag } };
	},
	version: ({ data: { rawTag } }) => rawTag,
	urls: ({ data: { base } }) => [`${base}_amd64.zip`, `${base}_arm64.zip`],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'gptscript-ai',
		repo: 'clio',
		tag: rawTag,
	}),
});
