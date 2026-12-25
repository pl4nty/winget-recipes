export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.adiirc.com/download.php',
		regex: /href="\/AdiIRC64\.(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: [
		'https://www.adiirc.com/AdiIRC64.{version}.exe',
		'https://www.adiirc.com/AdiIRC.{version}.exe',
	],
});
