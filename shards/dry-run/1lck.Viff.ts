export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1lck',
		repo: 'viff',
	},
	urls: [
		'https://github.com/1lck/viff/releases/download/{github.rawTag}/viff-v{version}-windows-amd64-setup.exe',
	],
	version: 'vv{version}',
});
