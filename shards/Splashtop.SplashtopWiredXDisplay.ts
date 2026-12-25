export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.splashtop.com/products/wiredxdisplay',
		regex: /xdisplay\/windows\/Splashtop_Wired_XDisplay_Agent_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.splashtop.com/xdisplay/windows/Splashtop_Wired_XDisplay_Agent_v{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.splashtop.com/products/wiredxdisplay',
	},
});
