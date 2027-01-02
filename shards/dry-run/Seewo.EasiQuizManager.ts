export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /EasiQuizManagerSetup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://oss1.seewo.com/software/SeewoYiJiaSoftWares/EasiQuizManager/EasiQuizManagerSetup_{version}.exe',
	],
});
