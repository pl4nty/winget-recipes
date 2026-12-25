export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/DerellLicht%2Fpretty-mark/releases/permalink/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitlab.com/DerellLicht/pretty-mark/-/releases/v{version}/downloads/PrettyReMarkV{version}.setup.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/DerellLicht/pretty-mark/-/releases/v{version}',
	},
});
