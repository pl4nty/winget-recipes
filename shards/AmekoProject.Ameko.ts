export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmekoProject',
		repo: 'Ameko',
		method: 'api-sort',
		assetRegex: /^(?:ameko\-win\-x64\-\d+\.\d+\.\d+\.\d+a\d+a\d+a\.zip)$/i,
	},
});
