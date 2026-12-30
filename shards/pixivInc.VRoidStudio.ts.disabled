export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vroid.com/en/studio',
		regex:
			/(?<link>https:\/\/download\.vroid\.com\/dist\/\w+\/VRoidStudio-v(?<version>\d+(?:\.\d+)+)-win\.exe)/i,
	},
	urls: ['{captures.link}'],
});
