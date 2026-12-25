export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'onyxcode-app',
		repo: 'onyxcode-releases',
	},
	urls: [
		'https://github.com/onyxcode-app/onyxcode-releases/releases/download/{github.rawTag}/OnyxCode-win32-x64-winget.exe',
	],
});
