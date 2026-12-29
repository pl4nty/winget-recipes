export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/pim/ktimetracker/master/windows/',
		regex: /ktimetracker-master-519-windows-cl-msvc(\d+)-x86_64\.exe/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/pim/ktimetracker/master/windows/ktimetracker-master-519-windows-cl-msvc{version}-x86_64.exe',
	],
});
