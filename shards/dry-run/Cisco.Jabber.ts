export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.webex.com/downloads/jabber.html',
		regex: /jabberclientwindows\/(?<build>\d+)\/CiscoJabberSetup\.msi/,
	},
	version: { source: 'display' },
	urls: ['https://binaries.webex.com/jabberclientwindows/{captures.build}/CiscoJabberSetup.msi'],
});
