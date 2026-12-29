export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.qsl.net/on6mu/rxsstv.htm',
		regex: /RX-SSTV v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.qsl.net/on6mu/download/Setup_RXSSTV.exe'],
});
