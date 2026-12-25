export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/disk-recovery/video-repair.php',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforVideo.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
