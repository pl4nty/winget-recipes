export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antibody-software.com/wizkey/download',
		regex: /\/files\/wizkey_(?<raw>\d+(?:_\d+)+)_setup\.exe/i,
	},
	version: '{captures.raw|_|.}',
	urls: ['https://antibody-software.com/files/wizkey_{captures.raw}_setup.exe'],
});
