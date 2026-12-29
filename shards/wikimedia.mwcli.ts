export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.wikimedia.org/api/v4/projects/16/releases?per_page=1',
		path: '0.tag_name',
	},
	urls: [
		'https://gitlab.wikimedia.org/api/v4/projects/16/packages/generic/mwcli/v{version}/mw_v{version}_windows_amd64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.wikimedia.org/repos/releng/cli/-/releases/v{version}',
	},
});
