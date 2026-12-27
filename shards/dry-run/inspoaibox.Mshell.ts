export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'inspoaibox',
		repo: 'Mshell',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/inspoaibox/Mshell/releases/download/{github.rawTag}/MShell-Setup-{version}.exe',
	],
});
