export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.editplus.com/download.html',
		regex: /epp(\d+(?:[._]\d+)+)_64bit\.exe/i,
	},
	urls: [
		'https://www.editplus.com/ftp/epp{version}_64bit.exe',
		'https://www.editplus.com/ftp/epp{version}_arm.exe',
	],
});
