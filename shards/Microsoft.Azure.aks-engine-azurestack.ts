export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'aks-engine-azurestack',
		tagRegex: /^(?:release-)?v/,
	},
	urls: [
		'https://github.com/Azure/aks-engine-azurestack/releases/download/{github.rawTag}/aks-engine-azurestack-{github.rawTag}-windows-amd64.zip',
	],
});
