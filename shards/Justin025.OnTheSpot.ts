export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ots-downloader',
		repo: 'onthespot',
		method: 'api-sort',
		assetRegex: /^(?:OnTheSpot\-x86_64\.exe)$/i,
	},
});
