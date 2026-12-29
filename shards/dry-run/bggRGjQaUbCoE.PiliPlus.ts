export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bggRGjQaUbCoE',
		repo: 'PiliPlus',
		method: 'api-latest',
		assetRegex: /^PiliPlus_windows_.+_x64_setup\.exe$/i,
	},
});
