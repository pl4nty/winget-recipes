export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lvcabral',
		repo: 'brs-desktop',
	},
	urls: [
		'https://github.com/lvcabral/brs-desktop/releases/download/v{version}/brs-desktop-{version}-windows.exe',
	],
});
