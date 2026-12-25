export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Molunerfinn',
		repo: 'PicGo',
	},
	urls: [
		'https://github.com/Molunerfinn/PicGo/releases/download/v{version}/PicGo-{version}-x64.exe',
		'https://github.com/Molunerfinn/PicGo/releases/download/v{version}/PicGo-{version}-ia32.exe',
		'https://github.com/Molunerfinn/PicGo/releases/download/v{version}/PicGo-{version}-arm64.exe',
	],
});
