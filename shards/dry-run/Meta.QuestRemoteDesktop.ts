export default defineShard({
	strategy: 'xml',
	version: {
		source: 'display',
	},
	xml: {
		url: 'https://www.oculus.com/sparkle-updates/6302841139769320/',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.url',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
