export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.voidtools.com/everything-1.5/',
		regex: /Everything-(\d+\.\d+\.\d+\.\d+[ab])\.x64-Setup\.exe/i,
	},
	urls: [
		'https://www.voidtools.com/Everything-{version}.x86-Setup.exe',
		'https://www.voidtools.com/Everything-{version}.x64-Setup.exe',
	],
});
