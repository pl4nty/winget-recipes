export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pizi-0',
		repo: 'flutter-scrcpygui',
	},
	urls: [
		'https://github.com/pizi-0/flutter-scrcpygui/releases/download/{github.rawTag}/scrcpygui-{version}-win.exe',
	],
});
