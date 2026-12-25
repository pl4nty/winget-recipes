export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LibreCAD',
		repo: 'LibreCAD',
	},
	urls: [
		'https://github.com/LibreCAD/LibreCAD/releases/download/v{version}/LibreCAD-v{version}-msvc.exe',
		'https://github.com/LibreCAD/LibreCAD/releases/download/v{version}/LibreCAD-v{version}-win64-msvc.exe',
	],
});
