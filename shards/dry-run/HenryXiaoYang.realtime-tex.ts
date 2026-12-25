export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HenryXiaoYang',
		repo: 'realtime-tex',
	},
	urls: [
		'https://github.com/HenryXiaoYang/realtime-tex/releases/download/v{version}/rtex-x86_64-pc-windows-msvc.zip',
	],
});
