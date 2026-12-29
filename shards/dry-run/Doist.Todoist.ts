export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://electron-dl.todoist.net/windows/latest.yml',
	},
	urls: [
		'https://electron-dl.todoist.net/windows/Todoist-win32-{version}-x64-latest.exe',
		'https://electron-dl.todoist.net/windows/Todoist-win32-{version}-arm64-latest.exe',
	],
});
