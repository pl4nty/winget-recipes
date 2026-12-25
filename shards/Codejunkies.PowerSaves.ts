export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.codejunkies.com/powersaves-for-amiibo/',
		regex: /Powersaves-for-AMIIBO-pc-v(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://www.codejunkies.com/powersaves-for-amiibo/software/Powersaves-for-AMIIBO-pc-v{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['Powersaves For AMIIBO_setup_v'],
		},
	],
});
