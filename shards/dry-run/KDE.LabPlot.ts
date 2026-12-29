export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://labplot.org/pages/download/',
		regex: /labplot-(\d+(?:\.\d+)+)-x86_64-setup\.exe/i,
	},
	urls: ['https://download.kde.org/stable/labplot/labplot-{version}-x86_64-setup.exe'],
});
