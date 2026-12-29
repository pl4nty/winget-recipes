export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://modao.cc/feature/downloads',
		regex: /win32\/modao-win32-ia32-zh-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://cdn-release.modao.cc/desktop/prod-{version}/win32/modao-win32-ia32-zh-{version}.exe',
		'https://cdn-release.modao.cc/desktop/prod-{version}/win32/modao-win32-x64-zh-{version}.exe',
	],
});
