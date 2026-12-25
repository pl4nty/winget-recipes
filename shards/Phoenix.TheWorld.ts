export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.theworld.cn/v7/',
		regex:
			/class="redown" href="https?:\/\/download\.theworld\.cn\/ver\/TWInst_(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['http://download.theworld.cn/ver/TWInst_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.theworld.cn/v7/notes.html',
	},
});
