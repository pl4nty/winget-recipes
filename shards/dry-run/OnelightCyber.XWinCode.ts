export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OnelightCyber',
		repo: 'XWinCode',
	},
	urls: [
		'https://github.com/OnelightCyber/XWinCode/releases/download/v{version}/XWinCode_{version}_x64-setup.exe',
	],
});
