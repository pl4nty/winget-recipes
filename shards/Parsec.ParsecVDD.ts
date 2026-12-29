export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://parsec.app/changelog',
		regex: /vdd\/parsec-vdd-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://builds.parsec.app/vdd/parsec-vdd-{version}.exe'],
});
