export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		'https://valorant.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.na.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://valorant.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.na.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://playvalorant.com/en-us/news/tags/patch-notes/',
	},
	replace: true,
});
