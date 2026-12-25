export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.shure.com/en-US/support/downloads/software-firmware-archive/wireless-workbench',
		regex: /mr-8">(6\.\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://files.shure.com/wireless-workbench/{version|.|-}/Wireless-Workbench-win-{version}.exe',
	],
});
