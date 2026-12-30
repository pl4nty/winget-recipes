export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rtkktr',
		repo: 'WriteImage',
		method: 'api-latest',
		assetRegex: /^WriteImage\.exe$/,
	},
});
