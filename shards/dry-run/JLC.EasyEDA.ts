export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://easyeda.com/page/download',
		regex: /easyeda-windows-x64-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://image.easyeda.com/files/easyeda-windows-x64-{version}.exe'],
});
