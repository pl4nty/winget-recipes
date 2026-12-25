export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dev-alt',
		repo: 'PortGhost',
	},
	urls: ['https://github.com/dev-alt/PortGhost/releases/download/v{version}/PortGhost.exe'],
});
