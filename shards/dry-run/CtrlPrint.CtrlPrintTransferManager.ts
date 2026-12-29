export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://apps.ctrlprint.net/apps/transfermanager/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['https://apps.ctrlprint.net/apps/transfermanager/CtrlPrintTransferManager.msi'],
});
