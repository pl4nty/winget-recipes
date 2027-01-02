export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timche',
		repo: 'gmail-desktop',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
