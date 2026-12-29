export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tatsh',
		repo: 'winprefs',
	},
	urls: [
		'https://github.com/Tatsh/winprefs/releases/download/{github.rawTag}/winprefs-{version}-win64-Release.zip',
		'https://github.com/Tatsh/winprefs/releases/download/{github.rawTag}/winprefs-{version}-win64-Release.exe',
		'https://github.com/Tatsh/winprefs/releases/download/{github.rawTag}/winprefs-{version}-win32-Release.exe',
		'https://github.com/Tatsh/winprefs/releases/download/{github.rawTag}/winprefs-{version}-winarm64-Release.exe',
	],
});
