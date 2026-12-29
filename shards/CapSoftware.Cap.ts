export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.crabnebula.app/update/cap/cap/windows-x86_64/0.0.0',
		regex: /"version":"(?<version>[^"]+)"[\s\S]*?"url":"(?<url>[^"?]+)/i,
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
		releaseNotesUrl: 'https://github.com/CapSoftware/Cap/releases/tag/cap-v{version}',
	},
});
