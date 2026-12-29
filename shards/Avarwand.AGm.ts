export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^AGm-(\d+(?:\.\d+)+)-Setup-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'avarwand',
		repo: 'AGm',
		method: 'api-latest',
		assetRegex: /^AGm-[\d.]+-Setup-x64\.msi$/i,
	},
});
