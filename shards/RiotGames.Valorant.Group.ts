function valorant(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			`https://valorant.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.${file}.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://valorant.secure.dyn.riotcdn.net/channels/public/x/installer/current/live.live.${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://playvalorant.com/en-us/news/tags/patch-notes/',
		},
		replace: true,
	});
}

export default {
	'RiotGames.Valorant.AP': valorant('ap'),
	'RiotGames.Valorant.BR': valorant('br'),
	'RiotGames.Valorant.EU': valorant('eu'),
	'RiotGames.Valorant.KR': valorant('kr'),
	'RiotGames.Valorant.LATAM': valorant('latam'),
	'RiotGames.Valorant.NA': valorant('na'),
};
