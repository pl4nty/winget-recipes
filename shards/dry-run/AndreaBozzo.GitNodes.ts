export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AndreaBozzo',
		repo: 'gitnodes',
	},
	urls: [
		'https://github.com/AndreaBozzo/gitnodes/releases/download/v{version}/gitnodes-x86_64-pc-windows-msvc.zip',
	],
});
