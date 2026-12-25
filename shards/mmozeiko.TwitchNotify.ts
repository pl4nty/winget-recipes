export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://github.com/mmozeiko/TwitchNotify/commits/master.atom',
		regex: /<entry>[\s\S]*?<updated>(?<version>\d{4}-\d{2}-\d{2})T/i,
	},
	urls: ['https://raw.githubusercontent.com/wiki/mmozeiko/TwitchNotify/TwitchNotify.zip'],
});
