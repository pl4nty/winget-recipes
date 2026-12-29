export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gnupg.org/download/index.html',
		regex: /gnupg-w32-(?<version>\d+(?:\.\d+)+)_(?<build>\d+)\.exe/i,
	},
	urls: ['https://gnupg.org/ftp/gcrypt/binary/gnupg-w32-{version}_{captures.build}.exe'],
});
