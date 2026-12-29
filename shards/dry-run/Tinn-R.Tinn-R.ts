export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://tinn-r.org/update/new_version.txt',
		regex: /Tinn-R_(\d+(?:[._]\d+)+)_setup\.exe/i,
	},
	urls: ['https://tinn-r.org/update/Tinn-R_{version}_setup.exe'],
});
