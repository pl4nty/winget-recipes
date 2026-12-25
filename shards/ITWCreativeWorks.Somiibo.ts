export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'somiibo',
		repo: 'download-server',
	},
	urls: [
		'https://github.com/somiibo/download-server/releases/download/{github.rawTag}/Somiibo-Setup.exe',
	],
});
