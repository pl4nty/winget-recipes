export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/games/kblackbox/master/windows/',
		regex: /kblackbox-master-980-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/games/kblackbox/master/windows/kblackbox-master-980-windows-cl-msvc{version}-x86_64.exe',
	],
});
