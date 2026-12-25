export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ronghuaxueleng',
		repo: 'claude-code-config-manage-gui',
	},
	urls: [
		'https://github.com/ronghuaxueleng/claude-code-config-manage-gui/releases/download/v{version}/claude-code-config-manager_{version}_x64-setup.exe',
	],
});
