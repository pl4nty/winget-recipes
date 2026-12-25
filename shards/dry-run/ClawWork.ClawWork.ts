export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clawwork-ai',
		repo: 'ClawWork',
	},
	urls: [
		'https://github.com/clawwork-ai/ClawWork/releases/download/v{version}/ClawWork-{version}-win-x64.exe',
	],
});
