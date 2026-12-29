export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://orangedatamining.com/download/',
		regex: /Orange3-(\d+(?:\.\d+)+)-x86_64\.exe/i,
	},
	urls: ['https://download.biolab.si/download/files/Orange3-{version}-x86_64.exe'],
});
