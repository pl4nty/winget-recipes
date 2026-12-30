export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mxnix',
		repo: 'kick',
	},
	urls: [
		'https://github.com/mxnix/kick/releases/download/{github.rawTag}/kick-windows-{version}-setup.exe',
	],
});
