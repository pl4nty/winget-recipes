export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'var-gg',
		repo: 'gitwink',
	},
	urls: [
		'https://github.com/var-gg/gitwink/releases/download/v{version}/gitwink_{version}_x64-setup.exe',
	],
});
