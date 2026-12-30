export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.tshell.online/api/app/latest',
		path: 'data.version',
	},
	urls: [
		'https://gitee.com/The-Blind/t-shell-store/releases/download/v{version}/T-Shell_{version}_x64_en-US.msi',
	],
});
