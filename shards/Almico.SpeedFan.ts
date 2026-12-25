export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.almico.com/sfdownload.php',
		regex: /The latest version is <a href="speedfan\d+\.exe">SpeedFan (?<version>\d+\.\d+)<\/a>/i,
	},
	urls: ['https://www.almico.com/instspeedfan{version|.|}.exe'],
});
