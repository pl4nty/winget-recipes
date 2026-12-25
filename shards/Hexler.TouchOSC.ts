export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hexler.net/touchosc#get',
		regex: /downloads\.hexler\.net\/touchosc\/touchosc-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://downloads.hexler.net/touchosc/touchosc-{version}-win-x64.exe'],
});
