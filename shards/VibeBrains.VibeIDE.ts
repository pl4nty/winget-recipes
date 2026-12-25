export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VibeBrains',
		repo: 'VibeIDE',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/VibeBrains/VibeIDE/releases/download/{github.rawTag}/VibeIDESetup.exe',
		'https://github.com/VibeBrains/VibeIDE/releases/download/{github.rawTag}/VibeIDESetup-arm64.exe',
	],
});
