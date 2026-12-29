export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/windows-data-recovery.php',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarDataRecovery.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
