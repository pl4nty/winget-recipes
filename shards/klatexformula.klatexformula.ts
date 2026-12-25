export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'klatexformula',
		file: 'klatexformula-{version}-win32.exe',
	},
	urls: [
		'https://sourceforge.net/projects/klatexformula/files/klatexformula/klatexformula-{version}/klatexformula-{version}-win32.exe/download',
	],
});
