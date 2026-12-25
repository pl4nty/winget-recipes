export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SwiftLaw-Conductor',
		repo: 'homebrew-tap',
		tagRegex: /^cli-v/,
	},
	urls: [
		'https://github.com/SwiftLaw-Conductor/homebrew-tap/releases/download/{github.rawTag}/swiftlaw-windows-x64.exe',
	],
});
