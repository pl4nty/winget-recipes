export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'otter-browser',
		file: 'otter-browser-win64-{version}-setup.exe',
	},
	urls: [
		'https://sourceforge.net/projects/otter-browser/files/otter-browser-{version}/otter-browser-win64-{version}-setup.exe/download',
	],
});
