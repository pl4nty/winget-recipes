export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://content.movavi.com/sparkle/ssm/win/x86_64/appcast/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
