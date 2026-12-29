export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codown.youdao.com/bageshuo/latest-windows.json',
		path: 'version',
	},
	urls: [
		'https://codown.youdao.com/bageshuo/releases/{version}/bageshuo_{version}_windows-x86_64-setup.exe',
	],
});
