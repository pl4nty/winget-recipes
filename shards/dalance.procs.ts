export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dalance',
		repo: 'procs',
	},
	urls: [
		'https://github.com/dalance/procs/releases/download/{github.rawTag}/procs-v{version}-x86_64-windows.zip',
	],
});
