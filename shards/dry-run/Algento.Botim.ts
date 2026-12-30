export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://botim.me/contactus/',
		regex: /(?<url>https:[^"'\s<>]*Botim_Setup_(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});
