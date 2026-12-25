export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.icecreamapps.com/ebook_reader_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.icecreamapps.com/ebook_reader_setup.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://icecreamapps.com/Ebook-Reader/changelog.html',
	},
});
