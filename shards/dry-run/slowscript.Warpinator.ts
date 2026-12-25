export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'slowscript',
		repo: 'warpinator-windows',
	},
	urls: [
		'https://github.com/slowscript/warpinator-windows/releases/download/v{version}/warpinator-setup_{version}.exe',
	],
});
