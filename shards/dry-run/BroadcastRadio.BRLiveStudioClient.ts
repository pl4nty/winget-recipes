export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://portal.broadcastradio.com/updates/apps/d6716c02-6225-4ca8-9f73-7db00fefe25c?track=full',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
