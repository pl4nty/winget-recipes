export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'flacsquisher',
		file: 'FlacSquisher-{version}-Win10-Installer.exe',
	},
	urls: [
		'https://sourceforge.net/projects/flacsquisher/files/flacsquisher/{version}/FlacSquisher-{version}-Win10-Installer.exe/download',
	],
});
