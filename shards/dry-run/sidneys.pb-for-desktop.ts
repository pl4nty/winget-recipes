export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'sidneys',
		repo: 'pb-for-desktop',
		method: 'api-latest',
		assetRegex: /^pb-for-desktop-[\d.]+-setup\.msi$/i,
	},
});
