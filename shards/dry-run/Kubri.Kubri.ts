export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kubri',
		repo: 'kubri',
	},
	urls: [
		'https://github.com/kubri/kubri/releases/download/v{version}/kubri_{version}_Windows_x86_64.zip',
		'https://github.com/kubri/kubri/releases/download/v{version}/kubri_{version}_Windows_i386.zip',
		'https://github.com/kubri/kubri/releases/download/v{version}/kubri_{version}_Windows_arm64.zip',
	],
});
