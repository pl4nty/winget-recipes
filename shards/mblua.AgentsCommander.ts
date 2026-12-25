export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mblua',
		repo: 'AgentsCommander',
	},
	urls: [
		'https://github.com/mblua/AgentsCommander/releases/download/v{version}/Agents.Commander_{version}_x64-setup.exe',
	],
});
