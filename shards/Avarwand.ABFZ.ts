export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^ABFZ-(\d+(?:\.\d+)+)-Setup-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'avarwand',
		repo: 'ABFZ',
		method: 'api-latest',
		assetRegex: /^ABFZ-[\d.]+-Setup-x64\.msi$/i,
	},
});
