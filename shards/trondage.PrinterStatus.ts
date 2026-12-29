export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trondage',
		repo: 'printstatus',
	},
	urls: [
		'https://github.com/trondage/printstatus/releases/download/v{version}/PrinterStatus-Setup-{version}.exe',
	],
});
