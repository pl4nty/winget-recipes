export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://files.openscad.org/',
		regex: /OpenSCAD-(\d{4}\.\d{2}(?:\.\d+)?)-x86-64-Installer\.exe"/i,
	},
	urls: [
		'https://files.openscad.org/OpenSCAD-{version}-x86-64-Installer.exe',
		'https://files.openscad.org/OpenSCAD-{version}-x86-32-Installer.exe',
	],
});
