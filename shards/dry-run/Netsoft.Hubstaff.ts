export default defineShard({
	strategy: 'xml',
	version: ({ version }) => {
		const {
			groups: [found],
		} = Anthelion.match(version, /ndard-windows-(\d+(?:-\d+)+)-/i);
		return found.replaceAll('-', '.');
	},
	xml: {
		url: 'https://app.hubstaff.com/appcast/release.xml?platform=Windows',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.url',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
