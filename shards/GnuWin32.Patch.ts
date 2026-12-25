export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/gnuwin32/rss?path=/patch',
		regex: /\/files\/patch\/(\d+(?:[.-]\d+)+)\/patch-\1-bin\.zip\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/gnuwin32/files/patch/{version}/patch-{version}-bin.zip/download',
	],
});
