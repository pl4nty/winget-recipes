export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UB-Mannheim',
		repo: 'tesseract',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
