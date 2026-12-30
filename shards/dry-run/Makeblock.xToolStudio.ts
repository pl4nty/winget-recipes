export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.xtool.com/efficacy/v1/data/type/atomm_studio_version/items',
		regex: /(?<url>https:[^"]*\/xTool-Studio-x64-(?<version>\d+(?:\.\d+)+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});
