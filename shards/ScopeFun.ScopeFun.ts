export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.scopefun.com/files/latest/Windows/',
		regex: /\/ScopeFun-(\d+(?:\.\d+)+)-win64\.exe"/i,
	},
	urls: ['https://www.scopefun.com/files/latest/Windows/ScopeFun-{version}-win64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/scopefun/scopefun-software/-/releases/Release_v.{version}',
	},
});
