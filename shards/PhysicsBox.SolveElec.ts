export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.physicsbox.com/indexsolveelec2en.html',
		regex: /Solve Elec (\d+\.\d+) for Windows/i,
	},
	urls: ['http://www.physicsbox.com/appfiles/solveelec{version|.|}frsetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'http://www.physicsbox.com/indexsolveelec2en.html',
	},
});
