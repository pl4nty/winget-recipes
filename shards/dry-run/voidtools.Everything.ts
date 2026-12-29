export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.voidtools.com/',
		regex: /Everything-(\d+(?:\.\d+)+)\.x64-Setup\.exe/i,
	},
	urls: [
		'https://www.voidtools.com/Everything-{version}.x64.msi',
		'https://www.voidtools.com/Everything-{version}.x64-Setup.exe',
		'https://www.voidtools.com/Everything-{version}.x64.zip',
		'https://www.voidtools.com/Everything-{version}.x86.msi',
		'https://www.voidtools.com/Everything-{version}.x86-Setup.exe',
		'https://www.voidtools.com/Everything-{version}.x86.zip',
		'https://www.voidtools.com/Everything-{version}.ARM64.zip',
		'https://www.voidtools.com/Everything-{version}.ARM.zip',
	],
});
