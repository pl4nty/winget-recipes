export default defineShard({
	strategy: 'redirect-match',
	version: {
		source: 'product',
	},
	redirectMatch: {
		url: ['https://aka.ms/vc14/vc_redist.arm64.exe'],
		regex: /VC_redist\.arm(\d+(?:[._-]\d+)*)/i,
		maxRedirects: 2,
	},
});
