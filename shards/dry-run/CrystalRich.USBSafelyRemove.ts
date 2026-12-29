export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://safelyremove.com/startdownload.htm?imm'],
		regex: /usbsafelyremovesetup_(\d+(?:[._-]\d+)*)/i,
	},
});
