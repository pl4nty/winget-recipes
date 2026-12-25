export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdnbtexplorer',
		file: 'jdNBTExplorer-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdnbtexplorer/files/{version}/jdNBTExplorer-{version}-WindowsInstaller.exe/download',
	],
});
