export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.alcpu.com/CoreTemp/',
		regex: /https:\/\/www\.alcpu\.com\/CoreTemp\/Core\-Temp\-setup\-v(\d+(?:\.\d+)+)\.207\.exe/i,
	},
	urls: ['https://www.alcpu.com/CoreTemp/Core-Temp-setup-v{version}.207.exe'],
});
