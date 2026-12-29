export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://poedit.com/updates_v2/win/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:shortVersionString',
	},
	urls: ['https://download.poedit.com/Poedit-{version}-setup.exe'],
});
