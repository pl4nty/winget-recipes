export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cloud.r-project.org/bin/windows/base/release.html',
		regex: /R-(\d+(?:\.\d+)+)-win\.exe/i,
	},
	urls: ['https://cloud.r-project.org/bin/windows/base/old/{version}/R-{version}-win.exe'],
});
