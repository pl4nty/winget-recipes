export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/decoration/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/decoration/versions/Decoration-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/decoration/changes.txt',
	},
});
