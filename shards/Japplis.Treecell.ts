export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/treecell/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/treecell/versions/Treecell-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/treecell/changes.txt',
	},
});
