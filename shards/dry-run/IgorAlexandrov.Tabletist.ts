export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igor-alexandrov',
		repo: 'tabletist',
	},
	urls: [
		'https://github.com/igor-alexandrov/tabletist/releases/download/v{version}/tabletist-v{version}-x86_64-pc-windows-msvc-setup.exe',
		'https://github.com/igor-alexandrov/tabletist/releases/download/v{version}/tabletist-v{version}-aarch64-pc-windows-msvc-setup.exe',
	],
});
