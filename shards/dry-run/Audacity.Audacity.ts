export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'audacity',
		repo: 'audacity',
		method: 'api-latest',
		assetRegex: /^(?:audacity-win-[\d.]+-arm64\.msi|audacity-win-[\d.]+-x86_64\.msi)$/i,
	},
});
