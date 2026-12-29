export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/bomber/master/windows/',
		regex: /bomber-master-969-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/bomber/master/windows/bomber-master-969-windows-cl-msvc{version}-x86_64.exe',
	],
});
