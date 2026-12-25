export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.airserver.com/downloads/pc/appcast-x64.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: [
		'https://dl.airserver.com/pc32/AirServer-{version}-x86-msi.zip',
		'https://dl.airserver.com/pc32/AirServer-{version}-x64-msi.zip',
	],
});
