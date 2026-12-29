export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitee.com/api/v5/repos/devcpp/cterm/releases/latest',
		path: 'tag_name',
	},
	urls: ['https://gitee.com/devcpp/cterm/releases/download/v{version}/CTerm-{version}.exe'],
});
