export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://portal.broadcastradio.com/updates/apps/135c63c9-e989-4ac0-9220-2a8eec644a75?track=full',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
