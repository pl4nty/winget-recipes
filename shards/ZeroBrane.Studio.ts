export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://studio.zerobrane.com/download',
		regex: /ZeroBraneStudioEduPack-(\d+\.\d+)-win32\.exe/i,
	},
	urls: ['https://download.zerobrane.com/ZeroBraneStudioEduPack-{version}-win32.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/pkulchenko/ZeroBraneStudio/blob/master/CHANGELOG.md',
	},
});
