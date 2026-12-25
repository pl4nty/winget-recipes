export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://en.codelyoko.fr/ifscl/download.cl',
		regex:
			/href=["']https:\/\/ifscl\.b-cdn\.net\/kolossus\/Kolossus_(?<file>(?<major>\d)(?<minor>\d)(?<patch>\d)_(?<build>\d+))_Win\.exe["']/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}-{captures.build}',
	urls: ['https://ifscl.b-cdn.net/kolossus/Kolossus_{captures.file}_Win.exe'],
});
