export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://image.yeastar.com/Linkus/Release/PC/latest.yml',
		regex: /Linkus Lite-(\d+(?:\.\d+)+)-win-setup\.exe/i,
	},
	urls: ['https://image.yeastar.com/Linkus/Release/PC/Linkus%20Lite-{version}-win-setup.exe'],
});
