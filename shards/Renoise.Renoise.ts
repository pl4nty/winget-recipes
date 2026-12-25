export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.renoise.com/download',
		regex: /files\.renoise\.com\/demo\/Renoise_(?<u>\d+(?:_\d+)+)_Demo_Windows\.exe/i,
	},
	version: '{captures.u|_|.}',
	urls: ['https://files.renoise.com/demo/Renoise_{captures.u}_Demo_Windows.exe'],
});
