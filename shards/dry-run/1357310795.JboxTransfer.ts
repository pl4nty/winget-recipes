export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1357310795',
		repo: 'JboxTransfer',
	},
	urls: [
		'https://github.com/1357310795/JboxTransfer/releases/download/v{version}/JboxTransfer.Webview2.Installer-win-any-no-runtime.exe',
	],
});
