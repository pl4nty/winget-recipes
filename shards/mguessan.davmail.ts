export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/davmail/rss?path=/davmail',
		regex:
			/\/davmail\/(?<release>\d+(?:\.\d+)+)\/davmail-(?<version>\d+(?:\.\d+)+-\d+)-setup64\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/davmail/files/davmail/{captures.release}/davmail-{version}-setup64.exe/download',
	],
});
