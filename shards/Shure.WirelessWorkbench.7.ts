export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.shure.com/en-US/sw/wwb-win'],
		regex: /ShureWWBSetup_x64-win\.(\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://www.shure.com/en-US/support/downloads/software-firmware-archive/wireless-workbench',
	},
});
