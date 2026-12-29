export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'henfrydls',
		repo: 'daylo',
	},
	urls: [
		'https://github.com/henfrydls/daylo/releases/download/v{version}/Daylo-windows-x64-setup.exe',
		'https://github.com/henfrydls/daylo/releases/download/v{version}/Daylo-windows-arm64-setup.exe',
	],
});
