export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'code-yeongyu',
		repo: 'oh-my-openagent',
	},
	urls: [
		'https://github.com/code-yeongyu/oh-my-openagent/releases/download/v{version}/omo-windows-x64-baseline.exe',
	],
});
