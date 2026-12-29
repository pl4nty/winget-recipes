export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitee.com/api/v5/repos/The-Blind/t-shell-store/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitee.com/The-Blind/t-shell-store/releases/download/v{version}/T-Shell_{version}_x64_en-US.msi',
	],
});
