export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^HaejeokRisuai_(\d+(?:\.\d+)+)_x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'nevaeh5379',
		repo: 'HaejeokRisuai',
		method: 'api-latest',
		assetRegex: /^HaejeokRisuai_[\d.]+_x64-setup\.exe$/i,
	},
});
