export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FreeCAD',
		repo: 'FreeCAD',
	},
	urls: [
		'https://github.com/FreeCAD/FreeCAD/releases/download/{version}/FreeCAD_{version}-Windows-x86_64-py311-installer.exe',
	],
});
