export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YoannDev90',
		repo: 'android-tools',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
