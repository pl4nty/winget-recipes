export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.browserstack.com/local-testing/downloads/native-app/windows/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: [
		{
			url: 'rss.0.channel.0.item.0.enclosure.0._attributes.url',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
