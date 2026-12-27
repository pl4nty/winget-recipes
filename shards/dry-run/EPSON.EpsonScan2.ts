export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.epson.eu/en_EU/support/sc/epson-workforce-ds-530/s/s1493?selected-os=Windows%2011',
		regex:
			/EPSON Scan 2 \(v(?<version>\d+(?:\.\d+)+)\)<\/span>[\s\S]*?href="(?<url>https:\/\/download\.epson-europe\.com\/[^"]+\.exe)"/i,
	},
	urls: ['{captures.url}'],
});
