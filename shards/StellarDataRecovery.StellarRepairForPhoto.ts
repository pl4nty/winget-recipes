export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/photo-repair-software.php',
		regex: /"softwareVersion": "(?<version>\d+(?:\.\d+)+) for Windows/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforPhoto.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
