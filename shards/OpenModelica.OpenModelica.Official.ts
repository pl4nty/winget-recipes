export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://openmodelica.org/download/download-windows/',
		regex:
			/latest official release <strong>(?<version>(?<minor>\d+\.\d+)\.(?<patch>\d+))<\/strong>/i,
	},
	urls: [
		'https://build.openmodelica.org/omc/builds/windows/releases/{captures.minor}/{captures.patch}/64bit/OpenModelica-v{version}-64bit.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'OpenModelica',
		repo: 'OpenModelica',
		tag: 'v{version}',
		cleanup: false,
	},
});
