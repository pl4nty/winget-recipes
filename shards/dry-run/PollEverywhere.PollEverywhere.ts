export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://polleverywhere-app.s3.amazonaws.com/win-stable/appcast.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: [
		'https://polleverywhere-app.s3.amazonaws.com/win-stable/{version}/PollEverywhere.Everyone.msi',
	],
});
