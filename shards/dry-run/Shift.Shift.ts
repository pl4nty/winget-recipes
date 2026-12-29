export default defineShard({
	strategy: 'xml',
	version: ({ version }) => {
		const {
			groups: [found],
		} = Anthelion.match(version, /shift-v(\d+(?:\.\d+)+)-/i);
		return found;
	},
	xml: {
		url: 'https://updates.tryshift.com/appcast/stable/windows-x64.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.url',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
});
