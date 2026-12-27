export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://portal.broadcastradio.com/updates/apps/e1fbc29a-451e-4c76-b6b8-4fd2c0e92182?track=full',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
