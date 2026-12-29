export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hst.com/Download.html',
		regex: /FastMeeting_Cloud_for_Windows_V(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://fs.hst.com/download/windows/{version}/FastMeeting_Cloud_for_Windows_V{version}.exe',
	],
});
