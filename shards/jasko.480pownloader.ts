export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'pontojasko',
		repo: 'jasko480paixador',
		method: 'api-list',
		tagRegex: /^oficial/,
		assetRegex: /^goofyinstaller\.exe$/,
	},
});
