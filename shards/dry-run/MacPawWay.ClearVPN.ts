export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://clearvpn.com/downloads/windows/com.macpaw.clearvpn.windows.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['https://clearvpn.com/downloads/windows/ClearVPNInstaller.msi'],
});
