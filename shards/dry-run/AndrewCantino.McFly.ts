export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cantino',
		repo: 'mcfly',
	},
	urls: [
		'https://github.com/cantino/mcfly/releases/download/v{version}/mcfly-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
