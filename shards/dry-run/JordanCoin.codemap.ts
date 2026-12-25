export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JordanCoin',
		repo: 'codemap',
	},
	urls: [
		'https://github.com/JordanCoin/codemap/releases/download/v{version}/codemap_{version}_windows_amd64.zip',
	],
});
