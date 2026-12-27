export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_milestone/latest/relnote.txt',
		regex: /Software version:[ \t]+(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_milestone/latest/AxisOptimizer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://www.axis.com/ftp/pub_soft/cam_srv/optimizer_milestone/latest/relnote.txt',
	},
	replace: true,
});
