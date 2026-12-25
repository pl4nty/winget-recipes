export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'entropiqinc',
		repo: 'agent',
	},
	urls: [
		'https://github.com/entropiqinc/agent/releases/download/{github.rawTag}/entropiq_{version}_windows_amd64.msi',
	],
});
