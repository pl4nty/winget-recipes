export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.datensen.com/download.html',
		regex: /downloads\/Meteor%20Modeler-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: ['https://www.datensen.com/downloads/Meteor%20Modeler-{version}-x64.exe'],
});
