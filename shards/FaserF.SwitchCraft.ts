export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FaserF',
		repo: 'SwitchCraft',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
