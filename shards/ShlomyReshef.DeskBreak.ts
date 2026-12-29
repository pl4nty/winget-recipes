export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shlomorsh',
		repo: 'desk-break',
	},
	urls: [
		'https://github.com/shlomorsh/desk-break/releases/download/v{version}/DeskBreak-Setup.exe',
	],
});
