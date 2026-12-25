export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XPOZpublic',
		repo: 'xpoz-cli',
	},
	urls: [
		'https://github.com/XPOZpublic/xpoz-cli/releases/download/v{version}/xpoz-cli-windows-amd64.exe',
	],
});
