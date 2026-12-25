export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GeminiLight',
		repo: 'MindOS',
		tagRegex: /^desktop-v/,
	},
	urls: [
		'https://github.com/GeminiLight/MindOS/releases/download/{github.rawTag}/MindOS-Setup-{version}.exe',
		'https://github.com/GeminiLight/MindOS/releases/download/{github.rawTag}/MindOS-Setup-{version}-arm64.exe',
	],
});
