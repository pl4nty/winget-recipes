export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jame581',
		repo: 'GodotManager',
	},
	urls: [
		'https://github.com/jame581/GodotManager/releases/download/v{version}/godman-windows-x64-{version}.zip',
	],
});
