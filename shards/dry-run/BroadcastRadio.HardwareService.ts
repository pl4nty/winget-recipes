export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://portal.broadcastradio.com/updates/apps/e5b1a09c-20a3-4bb7-9a3a-f8225da3dad4?track=full',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
