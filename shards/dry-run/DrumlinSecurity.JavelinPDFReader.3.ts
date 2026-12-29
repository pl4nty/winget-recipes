export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.drumlinsecurity.com/javelindownloads.php',
		regex: /javelin(\d+(?:\.\d+)+)setup\.exe/i,
	},
	urls: ['https://www.drumlinsecurity.com/kits/windows/javelin{version}setup.exe'],
});
