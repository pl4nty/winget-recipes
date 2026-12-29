export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.certum.eu/en/software/procertum-smartsign/',
		regex: /SimplySignDesktop-(\d+(?:\.\d+)+)-64-bit-en\.msi/i,
	},
	urls: [
		'https://www.files.certum.eu/software/SimplySignDesktop/Windows/{version}/SimplySignDesktop-{version}-64-bit-en.msi',
		'https://www.files.certum.eu/software/SimplySignDesktop/Windows/{version}/SimplySignDesktop-{version}-64-bit-pl.msi',
	],
});
