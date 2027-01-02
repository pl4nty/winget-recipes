export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^dot-(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'dothq',
		repo: 'browser-desktop',
		method: 'api-latest',
		assetRegex: /^dot-[\d.]+\.exe$/i,
	},
});
