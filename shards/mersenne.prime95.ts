export default defineShard({
	strategy: 'page-match',
	version: '{captures.release}b{captures.build}',
	pageMatch: {
		url: 'https://www.mersenne.org/download/',
		regex: /\/gimps\/(?<path>v\d+\/(?<release>\d+\.\d+)\/p95v\d+b(?<build>\d+))\.win64\.zip/i,
	},
	urls: [
		'https://www.mersenne.org/download/software/{captures.path}.win32.zip',
		'https://www.mersenne.org/download/software/{captures.path}.win64.zip',
	],
});
