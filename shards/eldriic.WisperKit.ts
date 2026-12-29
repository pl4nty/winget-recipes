export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eldriic',
		repo: 'WisperKit',
	},
	urls: [
		'https://github.com/eldriic/WisperKit/releases/download/v{version}/WisperKit-Setup-x64.exe',
		'https://github.com/eldriic/WisperKit/releases/download/v{version}/WisperKit-Setup-arm64.exe',
	],
});
