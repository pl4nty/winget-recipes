export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erict16',
		repo: 'glintmail',
	},
	urls: [
		'https://github.com/erict16/glintmail/releases/download/v{version}/ragdoll-mail-windows.zip',
	],
});
