export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^wheelofnumfortune\.avalonia-(\d+(?:\.\d+)+)-material-amd64\.msi$/im,
		).groups[0],
	github: {
		owner: 'GiulianoSpaghetti',
		repo: 'WheelOfNumFortune.Material',
		method: 'api-latest',
		assetRegex: /^wheelofnumfortune\.avalonia-[\d.]+-material-amd64\.msi$/i,
	},
});
