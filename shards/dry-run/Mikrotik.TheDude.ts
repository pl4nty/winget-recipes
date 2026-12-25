export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://upgrade.mikrotik.com/routeros/NEWESTa7.stable',
		regex: /^(\d+(?:\.\d+)+)\s/i,
	},
	urls: ['https://download.mikrotik.com/routeros/{version}/dude-install-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://download.mikrotik.com/routeros/{version}/CHANGELOG',
	},
});
