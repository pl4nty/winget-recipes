export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://imehd.baidu.com/nodeApi/getTplDetail?token=4b5b978065af11ee8148d75d569ec4b6',
		regex:
			/"updataLogDown"\s*:\s*"(?<url>https:\/\/[^"]+\/BaiduPinyinSetup_(?<version>\d+(?:\.\d+)+)\.exe)"/i,
	},
	urls: ['{captures.url}'],
});
