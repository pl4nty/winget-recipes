export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tropy',
		repo: 'tropy',
	},
	urls: [
		'https://github.com/tropy/tropy/releases/download/v{version}/setup-tropy-{version}-ia32.exe',
		'https://github.com/tropy/tropy/releases/download/v{version}/setup-tropy-{version}-x64.exe',
		'https://github.com/tropy/tropy/releases/download/v{version}/setup-tropy-{version}-arm64.exe',
	],
});
