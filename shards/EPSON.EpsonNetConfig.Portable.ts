export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.epson.eu/en_EU/support/sc/epson-workforce-pro-wf-6590dwf/s/s1411?selected-os=Windows%2011',
		regex:
			/EpsonNet Config Portable \(v(?<version>\d+(?:\.\d+)+)\)<\/span>[\s\S]*?href="(?<url>https:\/\/download\.epson-europe\.com\/[^"]+\.zip)"/i,
	},
	urls: ['{captures.url}'],
});
