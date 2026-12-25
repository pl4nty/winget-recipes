export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ronghuaxueleng',
		repo: 'claude-code-config-manage-gui',
	},
	urls: [
		'https://github.com/ronghuaxueleng/claude-code-config-manage-gui/releases/download/v{version}/claude-config-cli-{version}-Windows-x86_64.zip',
	],
});
