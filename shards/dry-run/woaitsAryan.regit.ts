export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'woaitsAryan',
		repo: 'regit',
	},
	urls: [
		'https://github.com/woaitsAryan/regit/releases/download/v{version}/regit_Windows_x86_64.zip',
		'https://github.com/woaitsAryan/regit/releases/download/v{version}/regit_Windows_arm64.zip',
	],
});
