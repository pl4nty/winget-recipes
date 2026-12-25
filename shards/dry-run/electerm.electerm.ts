export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'electerm',
		repo: 'electerm',
	},
	urls: [
		'https://github.com/electerm/electerm/releases/download/v{version}/electerm-{version}-win-x64-installer.exe',
		'https://github.com/electerm/electerm/releases/download/v{version}/electerm-{version}-win-arm64-installer.exe',
	],
});
