export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/kevinberger%2Fsafe-pdf-viewer/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		{
			url: '0.assets.links.0.direct_asset_url',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/kevinberger/safe-pdf-viewer/-/releases/v{version}',
	},
});
