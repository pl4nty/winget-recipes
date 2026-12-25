export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pluveto',
		repo: 'daan',
	},
	urls: [
		'https://github.com/pluveto/daan/releases/download/v{version}/daan_{version}_x64-setup.exe',
	],
});
