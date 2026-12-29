export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/education/kbruch/master/windows/',
		regex: /kbruch-master-971-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/education/kbruch/master/windows/kbruch-master-971-windows-cl-msvc{version}-x86_64.exe',
	],
});
