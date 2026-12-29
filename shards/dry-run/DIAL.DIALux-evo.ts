export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.dialux.com/en-GB/download/dialux-evo',
		regex: /DIALux_evo_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://cdn.dialux.com/evo/DIALux_evo_{version}.exe'],
});
