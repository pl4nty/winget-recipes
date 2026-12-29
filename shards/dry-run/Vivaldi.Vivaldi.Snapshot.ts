export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://update.vivaldi.com/update/1.0/win/appcast.x64.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: [
		'https://downloads.vivaldi.com/snapshot/Vivaldi.{version}.x64.exe',
		'https://downloads.vivaldi.com/snapshot/Vivaldi.{version}.arm64.exe',
	],
});
