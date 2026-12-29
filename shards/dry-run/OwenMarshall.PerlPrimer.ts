export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/perlprimer/rss?path=/PerlPrimer',
		regex: /PerlPrimer-(\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/perlprimer/files/PerlPrimer/{version}/PerlPrimer-{version}_setup.exe/download',
	],
});
