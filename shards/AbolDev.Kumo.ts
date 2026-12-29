export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AbolDev',
		repo: 'kumo-client',
	},
	urls: [
		'https://github.com/AbolDev/kumo-client/releases/download/v{version}/kumo-windows-x64-setup.exe',
		'https://github.com/AbolDev/kumo-client/releases/download/v{version}/kumo-windows-arm64-setup.exe',
	],
});
