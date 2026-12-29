export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AutoIDM',
		repo: 'pdt',
	},
	urls: [
		'https://github.com/AutoIDM/pdt/releases/download/v{version}/pdt-windows-x64.zip',
	],
});
