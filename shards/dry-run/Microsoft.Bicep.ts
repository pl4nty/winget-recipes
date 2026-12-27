export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'bicep',
	},
	urls: [
		'https://github.com/Azure/bicep/releases/download/v{version}/bicep-win-x64.exe',
		'https://github.com/Azure/bicep/releases/download/v{version}/bicep-win-arm64.exe',
		'https://github.com/Azure/bicep/releases/download/v{version}/bicep-setup-win-x64.exe',
	],
});
