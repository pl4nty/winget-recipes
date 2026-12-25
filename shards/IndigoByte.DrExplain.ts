export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.drexplain.com/download/getfile.php?product=drexplain'],
		regex: /\/drexplain_(?<version>\d+(?:_\d+)+)\.exe$/i,
	},
	version: '{version|_|.}',
});
