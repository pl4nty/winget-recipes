export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdmrpackinstaller',
		file: 'jdMrpackInstaller-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdmrpackinstaller/files/{version}/jdMrpackInstaller-{version}-WindowsInstaller.exe/download',
	],
});
