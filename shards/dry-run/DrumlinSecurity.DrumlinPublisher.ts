export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.drumlinsecurity.com/publisherdownloads.php',
		regex: /windows\/DrumlinPublisher(\d+(?:\.\d+)+)setup\.exe/i,
	},
	urls: ['https://www.drumlinsecurity.com/kits/windows/DrumlinPublisher{version}setup.exe'],
});
