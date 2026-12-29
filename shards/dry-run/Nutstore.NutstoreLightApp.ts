export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jianguoyun.com/static/exe/latestVersion',
		regex: /Nutstore-LightApp-Setup-win-ia32-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://dc-pkg-cdn.jianguoyun.com/static/exe/ex/{version}/Nutstore-LightApp-Setup-win-ia32-{version}.exe',
		'https://dc-pkg-cdn.jianguoyun.com/static/exe/ex/{version}/Nutstore-LightApp-Setup-win-x64-{version}.exe',
		'https://dc-pkg-cdn.jianguoyun.com/static/exe/ex/{version}/Nutstore-LightApp-Setup-win-arm64-{version}.exe',
	],
});
