export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.euw.exe'],
	state: {
		source: 'response-header',
		url: 'https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.euw.exe',
		header: 'etag',
	},
	replace: true,
});
