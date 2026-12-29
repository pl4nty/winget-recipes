function legendsOfRuneterra(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			`https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.${file}.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://bacon.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://playruneterra.com/en-us/news/tags/patch-notes/',
		},
		replace: true,
	});
}

export default {
	'RiotGames.LegendsOfRuneterra.Americas': defineShard({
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
	}),
	'RiotGames.LegendsOfRuneterra.Europe': legendsOfRuneterra('europe'),
	'RiotGames.LegendsOfRuneterra.SEA': legendsOfRuneterra('sea'),
};
