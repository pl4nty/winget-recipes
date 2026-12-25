export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.rebex.net/drive/download/',
		regex:
			/(?<url>https:\/\/www\.rebex\.net\/getfile\/[0-9a-f]{32}\/RebexDrive-(?<version>\d+(?:\.\d+)+)\.msi\/direct)/i,
	},
	urls: [
		{
			url: '{captures.url}',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.rebex.net/drive/release-notes/#{version}',
	},
});
