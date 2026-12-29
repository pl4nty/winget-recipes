export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://download.max.ru/win/release/update.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['https://download.max.ru/win/release/{version}/MAX.msi'],
});
