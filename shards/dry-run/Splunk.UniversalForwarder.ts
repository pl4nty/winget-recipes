export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.splunk.com/en_us/download/universal-forwarder.html',
		regex:
			/(?<url>https:\/\/download\.splunk\.com\/products\/universalforwarder\/releases\/(?<version>\d+(?:\.\d+)+)\/windows\/splunkforwarder-[\d.]+-\w+-windows-x64\.msi)/i,
	},
	urls: ['{captures.url}'],
});
