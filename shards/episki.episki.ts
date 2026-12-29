export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'episki',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/episki/desktop/releases/download/v{version}/episki-windows.exe',
	],
});
