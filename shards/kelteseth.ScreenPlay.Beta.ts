export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/kelteseth%2FScreenPlay/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		{
			url: 'https://getsp.de/releases/v{version}/ScreenPlay-v{version}-x64-windows-Release.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/kelteseth/ScreenPlay/-/releases/v{version}',
	},
});
