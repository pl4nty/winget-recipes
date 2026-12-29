export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^APC-(\d+(?:\.\d+)+)-Setup-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'avarwand',
		repo: 'APC',
		method: 'api-latest',
		assetRegex: /^APC-[\d.]+-Setup-x64\.msi$/i,
	},
});
