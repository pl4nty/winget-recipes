export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^AWT-(\d+(?:\.\d+)+)-Setup-x64\.msi$/im,
		).groups[0],
	github: {
		owner: 'avarwand',
		repo: 'AWT',
		method: 'api-latest',
		assetRegex: /^AWT-[\d.]+-Setup-x64\.msi$/i,
	},
});
