export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feci',
		repo: 'parley-deck-cli',
	},
	urls: [
		'https://github.com/feci/parley-deck-cli/releases/download/{github.rawTag}/parley-v{version}-windows-arm64.exe',
		'https://github.com/feci/parley-deck-cli/releases/download/{github.rawTag}/parley-v{version}-windows-x64.exe',
	],
});
