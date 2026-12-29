export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://efmer.com/download-boinctasks/',
		regex: /boinc_tasks\/unified\/setup_32_64_boinc_tasks_(?<raw>\d+(?:_\d+)+)\.exe/i,
	},
	version: '{version|_|.}',
	urls: [
		'https://efmer.eu/download/boinc/boinc_tasks/unified/setup_32_64_boinc_tasks_{captures.raw}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://efmer.com/download-boinctasks/',
	},
});
