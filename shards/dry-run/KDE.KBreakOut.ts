export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kbreakout/master/windows/',
		regex: /kbreakout-master-979-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/kbreakout/master/windows/kbreakout-master-979-windows-cl-msvc{version}-x86_64.exe',
	],
});
