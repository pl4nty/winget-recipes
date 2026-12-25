export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hoppscotch',
		repo: 'agent-releases',
	},
	urls: [
		'https://github.com/hoppscotch/agent-releases/releases/download/v{version}/Hoppscotch_Agent_win_x64.msi',
	],
});
