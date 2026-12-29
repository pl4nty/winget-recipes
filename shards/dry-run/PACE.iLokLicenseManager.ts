export default defineShard({
	strategy: 'xml',
	version: {
		source: 'product',
	},
	xml: {
		url: 'https://updates.ilok.com/iloklicensemanager/LicenseSupportInstallerWinAppcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.url',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
