export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dk1tb.de/downloadeng.htm',
		regex: /satpcsetup_eng_(?<raw>\d+_\d+)\.ZIP/i,
	},
	version: '{captures.raw|_|.}',
	urls: [
		{
			url: 'https://www.dk1tb.de/satpcsetup_eng_{captures.raw}.ZIP',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.dk1tb.de/downloadeng.htm',
	},
});
