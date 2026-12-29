export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^AVE-(\d+(?:\.\d+)+)-Setup-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'avarwand',
		repo: 'AVE',
		method: 'api-latest',
		assetRegex: /^AVE-[\d.]+-Setup-x64\.msi$/i,
	},
});
