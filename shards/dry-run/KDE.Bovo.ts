export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/bovo/master/windows/',
		regex: /bovo-master-963-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/bovo/master/windows/bovo-master-963-windows-cl-msvc{version}-x86_64.exe',
	],
});
