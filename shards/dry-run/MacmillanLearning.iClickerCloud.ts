export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.iclicker.com/downloads/iclicker-cloud/',
		regex: /iClicker%20Cloud%20Installer%20(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://downloads.iclicker.com/app-downloads/iClicker%20Cloud%20Installer%20{version}.msi',
	],
});
