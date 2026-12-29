export default defineShard({
	strategy: 'redirect-match',
	version: '{version|_|.}',
	redirectMatch: {
		url: [
			'https://www.adobe.com/go/dng_converter_win',
			'https://www.adobe.com/go/dng_converter_winarm',
		],
		regex: /AdobeDNGConverter_(?:x|arm)64_(\d+(?:_\d+)+)/i,
	},
});
