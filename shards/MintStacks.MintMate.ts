export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^MintMate-Setup-(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'mintstacks25',
		repo: 'mint',
		method: 'api-latest',
		assetRegex: /^MintMate-Setup-[\d.]+\.exe$/i,
	},
});
