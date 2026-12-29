export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.radiantviewer.com/download/',
		regex: /files\/RadiAnt-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://www.radiantviewer.com/files/RadiAnt-{version}-Setup.exe'],
});
