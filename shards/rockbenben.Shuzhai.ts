export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'shuzhai',
	},
	urls: [
		'https://github.com/rockbenben/shuzhai/releases/download/v{version}/shuzhai-{version}-x64-setup.exe',
	],
});
