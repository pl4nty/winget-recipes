export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'madirewolf',
		repo: 'promethea',
	},
	urls: [
		'https://github.com/madirewolf/promethea/releases/download/v{version}/Promethea-{version}-Setup.exe',
	],
});
