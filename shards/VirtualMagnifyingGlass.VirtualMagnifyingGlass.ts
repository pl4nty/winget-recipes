export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'magnifier',
		file: 'Vmg{version}_install.exe',
	},
	urls: [
		'https://sourceforge.net/projects/magnifier/files/magnifier%20for%20Windows/{version}/Vmg{version}_install.exe/download',
	],
});
