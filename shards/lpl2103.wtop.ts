export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lpl2103',
		repo: 'wtop',
		method: 'api-latest',
		assetRegex: /^wtop\.exe$/,
	},
});
