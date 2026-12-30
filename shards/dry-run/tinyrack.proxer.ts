export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tinyrack-net',
		repo: 'proxer',
	},
	urls: [
		'https://github.com/tinyrack-net/proxer/releases/download/{github.rawTag}/proxer-win-x64.exe',
		'https://github.com/tinyrack-net/proxer/releases/download/{github.rawTag}/proxer-win-arm64.exe',
	],
});
