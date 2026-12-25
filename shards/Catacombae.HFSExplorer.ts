export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'catacombae',
		file: 'hfsexplorer-{version}-setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/catacombae/files/HFSExplorer/{version}/hfsexplorer-{version}-setup.exe/download',
	],
});
