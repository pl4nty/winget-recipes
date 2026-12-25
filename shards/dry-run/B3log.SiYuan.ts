export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siyuan-note',
		repo: 'siyuan',
	},
	urls: [
		'https://github.com/siyuan-note/siyuan/releases/download/v{version}/siyuan-{version}-win.exe',
		'https://github.com/siyuan-note/siyuan/releases/download/v{version}/siyuan-{version}-win-arm64.exe',
	],
});
