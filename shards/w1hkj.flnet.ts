export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.w1hkj.org/files/flnet/',
		regex: /flnet-(?<version>\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		{
			url: 'https://www.w1hkj.org/files/flnet/flnet-{version}_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
