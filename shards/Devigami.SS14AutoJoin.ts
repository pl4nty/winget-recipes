export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devigami',
		repo: 'ss14-autojoin',
	},
	urls: [
		'https://github.com/devigami/ss14-autojoin/releases/download/v{version}/SS14AutoJoin-{version}-windows-x64.exe',
	],
});
