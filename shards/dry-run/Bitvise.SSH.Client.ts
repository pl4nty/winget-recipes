export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bitvise.com/versions/BvSshClient',
		regex:
			/<version ver="(?<version>\d+(?:\.\d+)+)"[^>]*\sinstaller="(?<installer>https:\/\/dl\.bitvise\.com\/BvSshClient-\d+\.exe)"/i,
	},
	urls: ['{captures.installer}'],
});
