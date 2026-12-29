export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^VictorLin\.EverythingCP\d+_(\d+(?:\.\d+)+)_x64__yazqh\d+evg\d+ve\.Msix$/im,
		).groups[0],
	github: {
		owner: 'lin-ycv',
		repo: 'EverythingCommandPalette',
		method: 'api-latest',
		assetRegex: /^VictorLin\.EverythingCP\d+_[\d.]+_x64__yazqh\d+evg\d+ve\.Msix$/i,
	},
});
