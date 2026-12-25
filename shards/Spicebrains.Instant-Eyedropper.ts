export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://instant-eyedropper.com/',
		regex: /\/download\/instant-eyedropper-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://instant-eyedropper.com/download/instant-eyedropper-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
