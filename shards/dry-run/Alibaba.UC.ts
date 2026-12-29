export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://drive.uc.cn/api/client_version',
		regex:
			/"winInstallerUrl":"(?<url>https:\/\/pdds\.ucweb\.com\/download\/stfile\/[^"/]+\/UCWin_V(?<version>\d+(?:\.\d+)+)_windows[^"/]*\.exe)"/i,
	},
	urls: ['{captures.url}'],
});
