export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vijayatm',
		repo: 'MidFlow',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
