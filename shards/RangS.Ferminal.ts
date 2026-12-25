export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RangS-1',
		repo: 'Ferminal',
		method: 'api-sort',
		assetRegex: /^fm\.exe$/i,
	},
});
