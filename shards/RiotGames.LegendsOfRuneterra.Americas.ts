export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		'https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.americas.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.americas.exe',
		header: 'etag',
	},
	replace: true,
});
