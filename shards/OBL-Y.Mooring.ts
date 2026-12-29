export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OBL-Y',
		repo: 'Mooring',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
