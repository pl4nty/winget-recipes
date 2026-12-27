export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Liaoyuanxinghuo',
		repo: 'DSH-Plugin-Manager',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/Liaoyuanxinghuo/DSH-Plugin-Manager/releases/download/{github.rawTag}/DSH.Manager_{version}_x64-setup.exe',
	],
});
