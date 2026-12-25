export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yutaka-Sawada',
		repo: 'MultiPar',
		method: 'api-sort',
		assetRegex: /^MultiPar\d{3}_setup\.exe$/i,
	},
});
