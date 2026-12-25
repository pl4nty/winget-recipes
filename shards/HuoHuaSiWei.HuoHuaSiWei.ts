export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.classpodcdn.com/mc/download/pkm/url?channel=stable&appId=huohua-learner-client-win',
		regex:
			/\/huohua-learner-client-win\/electron\/(?<version>\d+(?:\.\d+)+)\/(?<file>[^"/]+\.exe)/i,
	},
	urls: [
		'https://pkm-01.classpodcdn.com/v2/online/huohua-learner-client-win/electron/{version}/{captures.file}',
	],
});
