export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZhengyiLuo',
		repo: 'AgentsDock-Releases',
	},
	urls: [
		'https://github.com/ZhengyiLuo/AgentsDock-Releases/releases/download/v{version}/AgentsDock-{version}-win-x64.exe',
	],
});
