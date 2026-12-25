export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.fnprg.com/catvids/dl/Release.txt',
		regex: /(\d+\.\d+) - [A-Z][a-z]+ \d+, \d{4}/i,
	},
	urls: ['https://www.fnprg.com/catvids/dl_prg/catvids_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.fnprg.com/catvids/dl/Release.txt',
	},
});
