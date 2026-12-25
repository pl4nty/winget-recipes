export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/make',
		regex: /files\/make\/(\d+(?:\.\d+)+)\/make-[\d.]+\.exe/i,
	},
	urls: [
		'https://sourceforge.net/projects/gnuwin32/files/make/{version}/make-{version}.exe/download',
	],
});
