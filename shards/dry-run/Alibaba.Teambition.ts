export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.teambition.com/site/client-config',
		regex: /"pc"\s*:\s*"(?<url>https:\/\/[^"]+\/Teambition-(?<version>\d+(?:\.\d+)+)-win\.exe)"/i,
	},
	urls: ['{captures.url}'],
});
