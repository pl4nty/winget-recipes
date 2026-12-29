export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qr243vbi',
		repo: 'nekobox',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
