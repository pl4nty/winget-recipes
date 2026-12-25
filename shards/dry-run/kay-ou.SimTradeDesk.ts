export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kay-ou',
		repo: 'SimTradeDesk',
	},
	urls: [
		'https://github.com/kay-ou/SimTradeDesk/releases/download/v{version}/SimTradeDesk-Setup-{version}.exe',
	],
});
