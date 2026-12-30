export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Winpython\d+-(\d+(?:\.\d+)+)dotPyPy\.exe$/im,
		).groups[0],
	github: {
		owner: 'winpython',
		repo: 'winpython',
		method: 'api-latest',
		assetRegex: /^Winpython\d+-[\d.]+dotPyPy\.exe$/i,
	},
});
