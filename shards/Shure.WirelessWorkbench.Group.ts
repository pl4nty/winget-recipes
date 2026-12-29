export default {
	'Shure.WirelessWorkbench': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.shure.com/en-US/support/downloads/software-firmware-archive/wireless-workbench',
			regex: /mr-8">(6\.\d+(?:\.\d+)+)</i,
		},
		urls: [
			'https://files.shure.com/wireless-workbench/{version|.|-}/Wireless-Workbench-win-{version}.exe',
		],
	}),
	'Shure.WirelessWorkbench.7': defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: ['https://www.shure.com/en-US/sw/wwb-win'],
			regex: /ShureWWBSetup_x64-win\.(\d+\.\d+\.\d+)\.\d+\.exe$/i,
		},
		releaseNotes: {
			releaseNotesUrl:
				'https://www.shure.com/en-US/support/downloads/software-firmware-archive/wireless-workbench',
		},
	}),
};
