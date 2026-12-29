export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://apps.mypurecloud.com/background-assistant-windows/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: [
		'https://app.mypurecloud.com/background-assistant-windows/build-assets/{version}-18/genesys-cloud-background-assistant-windows-{version}-x86.exe',
	],
});
