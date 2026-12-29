export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://librepcb.org/blog/',
		regex: /-\d+_release_(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.librepcb.org/releases/{version}/librepcb-installer-{version}-windows-x86_64.exe',
	],
});
