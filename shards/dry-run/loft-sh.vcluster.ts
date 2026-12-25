export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loft-sh',
		repo: 'vcluster',
	},
	urls: [
		'https://github.com/loft-sh/vcluster/releases/download/v{version}/vcluster-windows-amd64.exe',
	],
});
