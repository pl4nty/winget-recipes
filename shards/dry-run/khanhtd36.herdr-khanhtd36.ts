export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'khanhtd36',
		repo: 'herdr',
		tagRegex: /^fork\-v/,
	},
	urls: [
		'https://github.com/khanhtd36/herdr/releases/download/{github.rawTag}/herdr-windows-x86_64.exe',
	],
});
