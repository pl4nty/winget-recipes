export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'betaflight',
		repo: 'betaflight-configurator',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
