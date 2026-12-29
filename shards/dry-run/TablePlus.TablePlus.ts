export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://tableplus.com/win/version.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:shortVersionString',
	},
	urls: ['https://files.tableplus.com/windows/{version}/TablePlusSetup.exe'],
});
