export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jnchen',
		repo: 'code_dejavu',
	},
	urls: [
		'https://github.com/jnchen/code_dejavu/releases/download/v{version}/code-dejavu_{version}_x64-setup.exe',
	],
});
