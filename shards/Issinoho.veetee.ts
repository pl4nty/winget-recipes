export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'issinoho',
		repo: 'veetee',
	},
	urls: [
		'https://github.com/issinoho/veetee/releases/download/v{version}/veetee-{version}-x86_64-windows.zip',
	],
});
