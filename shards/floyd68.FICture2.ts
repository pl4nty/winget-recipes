export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'floyd68',
		repo: 'FICture2',
		method: 'api-sort',
		assetRegex: /^(?:FICture\d+\-Setup\-\d+\.\d+\.exe)$/i,
	},
});
