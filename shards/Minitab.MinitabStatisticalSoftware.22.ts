export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.minitab.com/en-us/support/downloads/',
		regex:
			/files3\.minitab\.com\/prodinstalls\/minitab\/minitab22\/(22\.\d+\.\d+\.\d+)\/win\/massdeploy\/minitab/i,
	},
	urls: [
		'https://files3.minitab.com/prodinstalls/minitab/minitab22/{version}/win/massdeploy/minitab{version}.x64.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.minitab.com/en-us/support/downloads/',
	},
});
