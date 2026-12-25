export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axis.com/ftp/pub_soft/cam_srv/asa/x64/latest/relnote.txt',
		regex: /Software version:\s+(\d+(?:\.\d+)+)/i,
	},
	version: '{version}.0',
	urls: [
		'https://www.axis.com/ftp/pub_soft/cam_srv/asa/x64/latest/AxisStreamingAssistantSetupX64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.axis.com/ftp/pub_soft/cam_srv/asa/x64/latest/relnote.txt',
	},
});
