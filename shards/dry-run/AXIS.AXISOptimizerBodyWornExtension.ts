export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_body_worn/latest/relnote.txt',
		regex: /Software version:[ \t]+(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_body_worn/latest/AxisOptimizerBodyWornExtensionSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_body_worn/latest/relnote.txt',
	},
	replace: true,
});
