export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.maxthon.com/download/',
		regex: /maxthon_(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: ['https://pub.mxfast.net/file/mx-pub/inst/win/{version}/maxthon_{version}_x64.exe'],
});
