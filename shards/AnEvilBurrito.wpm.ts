export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnEvilBurrito',
		repo: 'win_power_monitor',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
