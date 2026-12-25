export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.deskin.io/download',
		regex: /dl\.deskin\.io\/windows\/DeskIn_Setup_v(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: ['https://dl.deskin.io/windows/DeskIn_Setup_v{version}_x64.exe'],
});
