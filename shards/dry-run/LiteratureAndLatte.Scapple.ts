export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.literatureandlatte.com/scapple/release-notes?os=Windows',
		regex: /Scapple-(\d+)-installer\.exe/i,
	},
	urls: [
		'https://www.literatureandlatte.com/scappleforwindows/downloads/Scapple-{version}-installer.exe',
	],
});
