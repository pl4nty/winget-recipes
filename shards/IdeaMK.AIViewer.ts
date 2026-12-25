export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aiviewer.com/downloadfinalstep.aspx',
		regex: /FREE Ai Viewer (\d+(?:\.\d+)+)</i,
	},
	version: '{version}.0.0',
	urls: ['https://aiviewer.com/aiviewersetup.exe'],
});
