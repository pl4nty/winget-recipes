export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://downloads.gingersoftware.com/files/windows/update3.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['https://downloads.gingersoftware.com/files/windows/distrib/Ginger_Writer_{version}.msi'],
});
