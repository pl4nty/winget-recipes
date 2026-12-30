export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qxsch',
		repo: 'ContainerDesktop',
		method: 'api-list',
		assetRegex: /^ContainerDesktop-[\d.]+-(?:x64|arm64)-ui\.msi$/i,
	},
});
