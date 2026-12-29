export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://portal.broadcastradio.com/updates/apps/6c31a0d5-33a2-43e0-ad06-46aec385935a?track=full',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
