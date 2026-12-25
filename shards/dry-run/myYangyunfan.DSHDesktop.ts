export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myYangyunfan',
		repo: 'dsh_desktop',
	},
	urls: [
		'https://github.com/myYangyunfan/dsh_desktop/releases/download/v{version}/DSH-Desktop-Setup-{version}-win-x64.exe',
		'https://github.com/myYangyunfan/dsh_desktop/releases/download/v{version}/DSH-Desktop-Setup-{version}-win-arm64.exe',
	],
});
