export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://supernote-windows-client.s3.us-west-1.amazonaws.com/windows-update/appcast_comEN.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
