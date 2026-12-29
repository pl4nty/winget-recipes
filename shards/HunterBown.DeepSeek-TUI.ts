export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hmbown',
		repo: 'CodeWhale',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
