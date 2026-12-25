export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'allankoechke',
		repo: 'which-win',
	},
	urls: [
		'https://github.com/allankoechke/which-win/releases/download/{github.rawTag}/which-windows-x64.exe',
	],
});
