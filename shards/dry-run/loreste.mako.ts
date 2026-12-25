export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loreste',
		repo: 'mako',
	},
	urls: [
		'https://github.com/loreste/mako/releases/download/v{version}/mako-x86_64-pc-windows-msvc.zip',
	],
});
