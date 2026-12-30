export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.rystadenergy.com/downloads',
		regex:
			/(?<url>https:\/\/www\.datocms-assets\.com\/75979\/\d+-cubebrowsersetup_x64_(?<version>\d+(?:_\d+)+)\.exe)\?dl=/i,
	},
	urls: ['{captures.url}'],
});
