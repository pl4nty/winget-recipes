export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rkward.kde.org/rkward-on-windows/',
		regex: /rkward-(\d+(?:\.\d+)+)-x86_64\.exe/i,
	},
	urls: ['https://download.kde.org/stable/rkward/{version}/rkward-{version}-x86_64.exe'],
});
