export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://mupdf.com/downloads',
		regex: /\/downloads\/archive\/mupdf\-(\d+(?:\.\d+)+)\-windows\.zip/i,
	},
	urls: ['https://mupdf.com/downloads/archive/mupdf-{version}-windows.zip'],
});
