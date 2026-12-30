export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kn-cdn.codemao.cn/application/kitten_update_info.json',
		regex: /"version": "(3\.\d+\.\d+)"/,
	},
	urls: ['https://kn-cdn.codemao.cn/zh/kitten-editor/win_kitten_installer_{version}.exe'],
});
