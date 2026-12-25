export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TeXworks',
		repo: 'texworks',
		method: 'api-sort',
		tagRegex: /^release-/,
		assetRegex: /^TeXworks-win10-setup-.*\.exe$/i,
	},
});
