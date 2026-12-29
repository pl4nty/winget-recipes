export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.yinxiang.com/public/YXWin6/update.xml',
		regex: /<release3 version="(?<version>[\d.]+)[^]*?\/public\/(?<file>Evernote_[\d.]+\.exe)/i,
	},
	urls: ['https://cdn-dl.yinxiang.com/YXWin6/public/{captures.file}'],
});
