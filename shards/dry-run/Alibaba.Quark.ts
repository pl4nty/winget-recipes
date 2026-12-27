export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.quark.cn/download/quarkpc?platform=pc&ch=pcquark@homepage_oficial'],
		regex: /\/QuarkPC_V(\d+(?:\.\d+)+)_pc_[^/]*-x64\)\.exe$/i,
	},
});
