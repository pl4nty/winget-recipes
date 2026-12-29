export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/graphics/karp/master/windows/',
		regex: /karp-master-646-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/graphics/karp/master/windows/karp-master-646-windows-cl-msvc{version}-x86_64.exe',
	],
});
