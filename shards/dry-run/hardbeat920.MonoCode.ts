export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hardbeat920',
		repo: 'monocode',
	},
	urls: [
		'https://github.com/hardbeat920/monocode/releases/download/v{version}/MonoCode_{version}_x64-setup.exe',
	],
});
