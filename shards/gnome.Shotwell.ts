export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.gnome.org/binaries/win32/shotwell/',
		regex: /shotwell-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.gnome.org/binaries/win32/shotwell/shotwell-setup-{version}.exe'],
});
