export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.corp.att.com/agnc/windows/',
		regex:
			/href=["'](?<url>https:\/\/www\.corp\.att\.com\/agnc\/wp-content\/uploads\/[^"'<>\s]*\/agnc_(?<version>\d+(?:\.\d+)+)\.msi)["']/i,
	},
	urls: ['{captures.url}'],
});
