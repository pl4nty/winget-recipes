export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.kde.org/ci-builds/network/tokodon/master/windows/',
		regex: /tokodon-master-(?<version>\d+)-windows-cl-(?<msvc>msvc\d+)-x86_64\.exe"/i,
	},
	urls: [
		'https://cdn.kde.org/ci-builds/network/tokodon/master/windows/tokodon-master-{version}-windows-cl-{captures.msvc}-x86_64.exe',
	],
});
