export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SamarthAgrawal-002',
		repo: 'ShrinkIt',
	},
	urls: [
		'https://github.com/SamarthAgrawal-002/ShrinkIt/releases/download/v{version}/docshrink-windows-x64.exe',
	],
});
