export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://netshare421.netlify.app/',
		regex: /(?<link>[^"'\s<>]*?NetShare-(?<version>\d+(?:\.\d+)+)-Setup\.exe)/i,
	},
	urls: ['https://netshare421.netlify.app/{captures.link}'],
});
