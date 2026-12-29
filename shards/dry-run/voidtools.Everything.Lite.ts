export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.voidtools.com/',
		regex: /Everything-(\d+(?:\.\d+)+)\.x86\.Lite-Setup\.exe/i,
	},
	urls: [
		'https://www.voidtools.com/Everything-{version}.x86.Lite.msi',
		'https://www.voidtools.com/Everything-{version}.x64.Lite.msi',
		'https://www.voidtools.com/Everything-{version}.x86.Lite-Setup.exe',
		'https://www.voidtools.com/Everything-{version}.x64.Lite-Setup.exe',
	],
});
