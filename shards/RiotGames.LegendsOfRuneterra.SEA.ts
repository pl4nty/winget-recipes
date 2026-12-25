export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		'https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.sea.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.sea.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://playruneterra.com/en-us/news/tags/patch-notes/',
	},
	replace: true,
});
