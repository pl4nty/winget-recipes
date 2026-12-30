export default defineShard({
	strategy: 'page-match',
	version: '{captures.major}.{captures.minor}.{version}.{captures.rev}',
	pageMatch: {
		url: 'https://logtagrecorders.com/software/logtag-xpress/',
		regex:
			/\/uploads\\\/(?<year>\d+)\\\/(?<month>\d+)\\\/LTXpress_(?<major>\d)(?<minor>\d+)r(?<version>\d+)-(?<rev>\d+)\.zip/i,
	},
	urls: [
		'https://logtagrecorders.com/app/uploads/{captures.year}/{captures.month}/LTXpress_{captures.major}{captures.minor}r{version}-{captures.rev}.zip',
	],
});
