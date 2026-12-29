export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kapman/master/windows/',
		regex: /kapman-master-998-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/kapman/master/windows/kapman-master-998-windows-cl-msvc{version}-x86_64.exe',
	],
});
