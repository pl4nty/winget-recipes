export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'molqzone',
		repo: 'pxlobster',
	},
	urls: [
		'https://github.com/molqzone/pxlobster/releases/download/v{version}/pxlobster-windows-x86_64.zip',
	],
});
