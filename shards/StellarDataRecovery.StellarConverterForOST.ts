export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/convert-ost-to-pst.php',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarConverterforOST-Corporate.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
