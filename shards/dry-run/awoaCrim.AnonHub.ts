export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awoaCrim',
		repo: 'AnonHub',
	},
	urls: [
		'https://github.com/awoaCrim/AnonHub/releases/download/v{version}/AnonHub-{version}-windows-x64-setup.exe',
		'https://github.com/awoaCrim/AnonHub/releases/download/v{version}/AnonHub-{version}-windows-arm64-setup.exe',
	],
});
