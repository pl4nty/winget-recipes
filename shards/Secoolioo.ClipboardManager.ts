export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Secoolioo',
		repo: 'clipboard-manager',
	},
	urls: [
		'https://github.com/Secoolioo/clipboard-manager/releases/download/v{version}/ClipboardManager.exe',
		'https://github.com/Secoolioo/clipboard-manager/releases/download/v{version}/ClipboardManager-arm64.exe',
	],
});
