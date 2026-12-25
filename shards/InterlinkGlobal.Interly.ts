export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'interlinkglobal',
		repo: 'Interly',
	},
	urls: [
		'https://github.com/interlinkglobal/Interly/releases/download/{github.rawTag}/InterlySetup-x64.exe',
	],
});
