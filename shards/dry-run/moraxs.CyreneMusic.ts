export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^CyreneMusic_(\d+(?:\.\d+)+)_setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'moraxs',
		repo: 'CyreneMusic',
		method: 'api-latest',
		assetRegex: /^CyreneMusic_[\d.]+_setup\.exe$/i,
	},
});
