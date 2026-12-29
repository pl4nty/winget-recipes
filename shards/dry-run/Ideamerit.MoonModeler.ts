export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.datensen.com/download.html',
		regex: /downloads\/Moon%20Modeler-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: ['https://www.datensen.com/downloads/Moon%20Modeler-{version}-x64.exe'],
});
