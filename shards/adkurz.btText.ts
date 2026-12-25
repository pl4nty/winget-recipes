export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adkurz',
		repo: 'btText',
	},
	urls: [
		'https://github.com/adkurz/btText/releases/download/{github.rawTag}/btText-{version}-setup-windows.exe',
	],
});
