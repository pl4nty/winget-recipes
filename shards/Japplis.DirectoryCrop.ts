export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/directory-crop/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/directory-crop/versions/DirectoryCrop-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/directory-crop/changes.txt',
	},
});
