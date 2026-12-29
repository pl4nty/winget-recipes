export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.drumlinsecurity.com/javelindownloads.php',
		regex: /windows\/javelin(3(?:\.\d+)+)prosetup\.exe/i,
	},
	urls: ['https://www.drumlinsecurity.com/kits/windows/javelin{version}prosetup.exe'],
});
