export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fluentmoheshwar',
		repo: 'TauriWinTools',
	},
	urls: [
		'https://github.com/fluentmoheshwar/TauriWinTools/releases/download/v{version}/TauriWinTools_{version}_Setup.exe',
	],
});
