export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://d2td7dqidlhjx7.cloudfront.net/prod/global/windows/WorkSpacesAppCastx64.xml',
		path: 'rss.0.channel.0.item.0.enclosure.0._attributes.sparkle:version',
	},
	urls: ['rss.0.channel.0.item.0.enclosure.0._attributes.url'],
	releaseNotes: {
		releaseNotesUrl: 'https://d2td7dqidlhjx7.cloudfront.net/prod/global/windows/relnotes.html',
	},
});
