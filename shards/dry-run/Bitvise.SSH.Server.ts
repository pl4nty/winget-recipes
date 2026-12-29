export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bitvise.com/versions/BvSshServer',
		regex:
			/<version ver="(?<version>\d+(?:\.\d+)+)"[^>]*\sinstaller="(?<installer>https:\/\/dl\.bitvise\.com\/BvSshServer-\d+\.exe)"/i,
	},
	urls: ['{captures.installer}'],
});
