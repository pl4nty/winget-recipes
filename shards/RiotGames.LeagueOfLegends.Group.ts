function leagueOfLegends(channel: string, region: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			`https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/${channel}.${region}.exe`,
		],
		state: {
			source: 'response-header',
			url: `https://lol.secure.dyn.riotcdn.net/channels/public/x/installer/current/${channel}.${region}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.leagueoflegends.com/en-us/news/tags/patch-notes/',
		},
		replace: true,
	});
}

export default {
	'RiotGames.LeagueOfLegends.BR': leagueOfLegends('live', 'br'),
	'RiotGames.LeagueOfLegends.EUNE': leagueOfLegends('live', 'eune'),
	'RiotGames.LeagueOfLegends.EUW': defineShard({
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
	}),
	'RiotGames.LeagueOfLegends.JP': leagueOfLegends('live', 'jp'),
	'RiotGames.LeagueOfLegends.KR': leagueOfLegends('live', 'kr'),
	'RiotGames.LeagueOfLegends.LA1': leagueOfLegends('live', 'la1'),
	'RiotGames.LeagueOfLegends.LA2': leagueOfLegends('live', 'la2'),
	'RiotGames.LeagueOfLegends.NA': leagueOfLegends('live', 'na'),
	'RiotGames.LeagueOfLegends.OC1': leagueOfLegends('live', 'oc1'),
	'RiotGames.LeagueOfLegends.PBE': leagueOfLegends('pbe', 'pbe'),
	'RiotGames.LeagueOfLegends.PH2': leagueOfLegends('live', 'ph2'),
	'RiotGames.LeagueOfLegends.RU': leagueOfLegends('live', 'ru'),
	'RiotGames.LeagueOfLegends.SG2': leagueOfLegends('live', 'sg2'),
	'RiotGames.LeagueOfLegends.TH2': leagueOfLegends('live', 'th2'),
	'RiotGames.LeagueOfLegends.TR': leagueOfLegends('live', 'tr'),
	'RiotGames.LeagueOfLegends.TW2': leagueOfLegends('live', 'tw2'),
	'RiotGames.LeagueOfLegends.VN2': leagueOfLegends('live', 'vn2'),
};
