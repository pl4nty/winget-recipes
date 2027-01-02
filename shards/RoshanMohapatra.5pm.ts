export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rosshanmohapatra',
		repo: '5pm-workhour-tracker',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
