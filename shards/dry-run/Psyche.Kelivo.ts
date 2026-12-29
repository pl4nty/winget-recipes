export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Kelivo_windows_(\d+(?:\.\d+)+\+\d+)_setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'Chevey339',
		repo: 'kelivo',
		method: 'api-latest',
		assetRegex: /^Kelivo_windows_[\d.]+\+\d+_setup\.exe$/i,
	},
});
