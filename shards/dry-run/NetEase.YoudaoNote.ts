export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://artifact.lx.netease.com/download/ynote-electron/latest-windows.yml',
		regex: /有道云笔记-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://artifact.lx.netease.com/download/ynote-electron/有道云笔记-{version}.exe'],
});
