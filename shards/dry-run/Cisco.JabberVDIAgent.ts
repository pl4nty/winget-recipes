export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.webex.com/downloads/jabber/jabber-vdi.html',
		regex: /jabbervdiwindows\/(?<build>\d+)\/CiscoJVDIAgentSetup\.msi/,
	},
	version: { source: 'display' },
	urls: ['https://binaries.webex.com/jabbervdiwindows/{captures.build}/CiscoJVDIAgentSetup.msi'],
});
