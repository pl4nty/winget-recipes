export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://web.mit.edu/drela/Public/web/xfoil/',
		regex: /href="XFOIL(\d+\.\d+)\.zip"/i,
	},
	urls: ['https://web.mit.edu/drela/Public/web/xfoil/XFOIL{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://web.mit.edu/drela/Public/web/xfoil/',
	},
});
