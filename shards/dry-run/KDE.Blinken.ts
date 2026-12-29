export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/education/blinken/master/windows/',
		regex: /blinken-master-934-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/education/blinken/master/windows/blinken-master-934-windows-cl-msvc{version}-x86_64.exe',
	],
});
