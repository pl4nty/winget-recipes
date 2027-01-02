export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kingpin1dev',
		repo: 'VICE-Sonar',
		method: 'api-latest',
		assetRegex: /^ViceSonar_Setup_v[\d.]+\.exe$/,
	},
});
