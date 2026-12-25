export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://static.codemao.cn/turtle/client/release/production-win32.yml',
	},
	urls: [
		'https://static.codemao.cn/turtle/client/release/%E6%B5%B7%E9%BE%9F%E7%BC%96%E8%BE%91%E5%99%A82-x32-{version}.exe',
		'https://static.codemao.cn/turtle/client/release/%E6%B5%B7%E9%BE%9F%E7%BC%96%E8%BE%91%E5%99%A82-x64-{version}.exe',
	],
});
