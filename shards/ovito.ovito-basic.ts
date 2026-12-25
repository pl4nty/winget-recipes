export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ovito.org/windows-downloads/',
		regex: /\/download\/master\/ovito-basic-(\d+(?:\.\d+)+)-win64\.exe/i,
	},
	urls: ['https://www.ovito.org/download/master/ovito-basic-{version}-win64.exe'],
});
