export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'brutalchess',
		file: 'brutalchess-alpha-{version}-win32.exe',
	},
	urls: [
		'https://sourceforge.net/projects/brutalchess/files/brutalchess-alpha/brutalchess-alpha-{version}/brutalchess-alpha-{version}-win32.exe/download',
	],
});
