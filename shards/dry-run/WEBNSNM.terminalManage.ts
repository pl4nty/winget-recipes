export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WEBNSNM',
		repo: 'terminal-Manage',
	},
	urls: [
		'https://github.com/WEBNSNM/terminal-Manage/releases/download/v{version}/terminalManage-Setup-{version}.exe',
	],
});
