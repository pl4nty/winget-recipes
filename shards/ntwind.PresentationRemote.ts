export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ntwind.com/remote/presentation.html',
		regex: /PresentationRemote_(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://www.ntwind.com/files/PresentationRemote_{version}-win-x64.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.ntwind.com/remote/presentation/what-is-new.html' },
});
