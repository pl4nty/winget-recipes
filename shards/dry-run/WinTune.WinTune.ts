export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Skpow1234',
		repo: 'TheWindowsTunning',
	},
	urls: [
		'https://github.com/Skpow1234/TheWindowsTunning/releases/download/{github.rawTag}/WinTune-{version}-win-x64.zip',
		'https://github.com/Skpow1234/TheWindowsTunning/releases/download/{github.rawTag}/WinTune-{version}-win-arm64.zip',
	],
});
