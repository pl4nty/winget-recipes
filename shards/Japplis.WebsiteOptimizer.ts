export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.japplis.com/website-optimizer/version.txt',
		regex: /^(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.japplis.com/website-optimizer/versions/WebsiteOptimizer-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.japplis.com/website-optimizer/changes.txt',
	},
});
