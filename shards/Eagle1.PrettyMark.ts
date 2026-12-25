export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/eagle1%2Fprettymark/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		'https://gitlab.com/api/v4/projects/eagle1%2Fprettymark/packages/generic/prettymark/{version}/PrettyMark-Setup-{version}-win-x64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/eagle1/prettymark/-/releases/v{version}',
	},
});
