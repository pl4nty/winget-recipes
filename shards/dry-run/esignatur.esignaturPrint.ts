export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esignaturByScrive',
		repo: 'PrinterDriver',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/esignaturByScrive/PrinterDriver/releases/download/{github.rawTag}/esignaturPrint-{version}.exe',
	],
});
