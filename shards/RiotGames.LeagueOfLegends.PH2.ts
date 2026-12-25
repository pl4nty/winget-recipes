export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.ph2.exe'],
	state: {
		source: 'response-header',
		url: 'https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.ph2.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.leagueoflegends.com/en-us/news/tags/patch-notes/',
	},
	replace: true,
});
