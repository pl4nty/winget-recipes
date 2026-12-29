export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitrecover.com/windows-live-mail-converter/',
		regex: /"softwareVersion"\s*:\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://dl.bitrecover.com/bitrecover-windows-live-mail-converter-wizard.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
