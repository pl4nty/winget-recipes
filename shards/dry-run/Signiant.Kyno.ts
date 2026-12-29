export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://updates.lesspain.software/release/lesspain-win.rss',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.link.0'],
});
