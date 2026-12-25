export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liukaizheng',
		repo: 'zevria',
	},
	urls: [
		'https://github.com/liukaizheng/zevria/releases/download/v{version}/zevria-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
