export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tianemon',
		repo: 'EasyMint',
	},
	urls: [
		'https://github.com/tianemon/EasyMint/releases/download/v{version}/EasyMint-windows-x64-{version}.exe',
	],
});
