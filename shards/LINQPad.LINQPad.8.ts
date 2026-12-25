export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.linqpad.net/Download.aspx',
		regex: /lblLINQPad8Version">(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://cdn.linqpad.net/public/LINQPad8Setup.exe'],
});
