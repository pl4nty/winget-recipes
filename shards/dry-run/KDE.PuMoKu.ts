export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/pumoku/master/windows/',
		regex: /pumoku-master-319-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/pumoku/master/windows/pumoku-master-319-windows-cl-msvc{version}-x86_64.exe',
	],
});
