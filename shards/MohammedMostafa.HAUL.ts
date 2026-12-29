export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omrg15603-netizen',
		repo: 'haul-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
