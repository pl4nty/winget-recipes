export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.quirkos.com/get.html',
		regex: /Quirkos_(\d+(?:\.\d+)+)_installer\.exe/i,
	},
	urls: ['https://www.quirkos.com/Quirkos_{version}_installer.exe'],
});
