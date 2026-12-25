export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'any-listen',
		repo: 'any-listen-desktop',
	},
	urls: [
		'https://github.com/any-listen/any-listen-desktop/releases/download/v{version}/any-listen-{version}-x64-Setup.exe',
		'https://github.com/any-listen/any-listen-desktop/releases/download/v{version}/any-listen-{version}-arm64-Setup.exe',
	],
});
