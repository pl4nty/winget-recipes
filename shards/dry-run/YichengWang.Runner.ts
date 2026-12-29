export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Runner-Setup-(\d+(?:\.\d+)+)-x64\.exe$/im,
		).groups[0],
	github: {
		owner: 'yicheng47',
		repo: 'runner',
		method: 'api-latest',
		assetRegex: /^Runner-Setup-[\d.]+-x64\.exe$/i,
	},
});
