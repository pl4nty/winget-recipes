export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://egnyte-cdn.egnyte.com/egnytedrive/win/en-us/versions/default.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:shortVersionString',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
