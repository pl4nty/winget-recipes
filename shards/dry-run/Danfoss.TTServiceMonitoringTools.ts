export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.turbocoroem.com/en/categories-page/compressor-software/',
		regex: />TT\/TG\s*Series\s*SMT\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.turbocoroem.com/media/z2pmxfz3/tt-smt-{version|.|}.zip'],
});
