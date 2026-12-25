export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'praat',
		repo: 'praat.github.io',
	},
	urls: [
		'https://github.com/praat/praat.github.io/releases/download/v{version}/praat7003_win-intel32.zip',
		'https://github.com/praat/praat.github.io/releases/download/v{version}/praat7003_win-x64v3.zip',
		'https://github.com/praat/praat.github.io/releases/download/v{version}/praat7003_win-arm64.zip',
	],
});
