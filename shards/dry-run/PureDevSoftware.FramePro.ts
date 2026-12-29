export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.puredevsoftware.com/framepro/Download.htm',
		regex: /">Version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.puredevsoftware.com/download.php?file=FramePro_x64_setup.exe&type=exe'],
});
