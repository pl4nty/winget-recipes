export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ironship',
		repo: 'WordHunter',
		tagRegex: /^WordHunter/,
	},
	urls: [
		'https://github.com/Ironship/WordHunter/releases/download/{github.rawTag}/Word.Hunter.Setup.exe',
	],
});
