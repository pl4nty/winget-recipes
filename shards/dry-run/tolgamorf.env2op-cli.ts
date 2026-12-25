export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tolgamorf',
		repo: 'env2op-cli',
	},
	urls: [
		'https://github.com/tolgamorf/env2op-cli/releases/download/v{version}/env2op-windows-x64.zip',
	],
});
