export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'acrylic',
		file: '{version}/Acrylic.exe',
	},
	urls: ['https://sourceforge.net/projects/acrylic/files/Acrylic/{version}/Acrylic.exe/download'],
	releaseNotes: {
		releaseNotesUrl: 'https://mayakron.altervista.org/support/acrylic/Home.htm',
	},
});
