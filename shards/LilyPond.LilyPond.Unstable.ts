export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://gitlab.com/api/v4/projects/lilypond%2Flilypond/releases?per_page=20',
		regex: /"tag_name":"v(\d+\.\d*[13579]\.\d+)"/i,
	},
	urls: [
		'https://gitlab.com/api/v4/projects/lilypond%2Flilypond/packages/generic/lilypond/{version}/lilypond-{version}-mingw-x86_64.zip',
	],
});
