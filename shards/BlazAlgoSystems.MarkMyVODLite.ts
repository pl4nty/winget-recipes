export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jblaz6335',
		repo: 'markmyvod-lite',
		method: 'api-sort',
		assetRegex: /^(?:MarkMyVOD\-Lite\-\d+\.\d+\-Windows\-Final\.zip)$/i,
	},
});
