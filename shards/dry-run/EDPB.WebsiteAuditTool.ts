export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://code.europa.eu/api/v4/projects/615/releases/permalink/latest',
		path: 'tag_name',
	},
	urls: [
		'https://code.europa.eu/api/v4/projects/615/packages/generic/wat/{version}/website-audit-Setup-{version}.exe',
	],
});
