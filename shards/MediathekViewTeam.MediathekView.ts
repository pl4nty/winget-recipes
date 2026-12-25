export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://download.mediathekview.de/stabil/updates-win.xml',
		path: 'updateDescriptor.0.entry.0._attributes.newVersion',
	},
	urls: [
		'https://download.mediathekview.de/stabil/MediathekView-{version}-win.exe',
		{
			url: 'https://download.mediathekview.de/stabil/MediathekView-{version}-win-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://mediathekview.de/changelog/{version|.|-}/',
	},
});
