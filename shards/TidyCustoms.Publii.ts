export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://getpublii.com/download/',
		regex: /href="\/download\/Publii-(?<version>\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://getpublii.com/download/Publii-{version}.exe'],
});
