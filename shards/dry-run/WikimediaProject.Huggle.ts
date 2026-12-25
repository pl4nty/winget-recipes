export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huggle',
		repo: 'huggle3-qt-lx',
	},
	urls: [
		'https://github.com/huggle/huggle3-qt-lx/releases/download/{version}/huggle_{version}.exe',
		'https://github.com/huggle/huggle3-qt-lx/releases/download/{version}/huggle_{version}_x64.exe',
	],
});
