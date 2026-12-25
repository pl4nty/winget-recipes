export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.w1hkj.org/files/flrig/',
		regex: /flrig-(\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		{
			url: 'https://www.w1hkj.org/files/flrig/flrig-{version}_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
