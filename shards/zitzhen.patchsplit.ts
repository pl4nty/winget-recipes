export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zitzhen',
		repo: 'patchsplit',
	},
	urls: [
		'https://github.com/zitzhen/patchsplit/releases/download/v{version}/patchsplit-windows-x86_64.zip',
	],
});
