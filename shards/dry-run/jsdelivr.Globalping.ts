export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jsdelivr',
		repo: 'globalping-cli',
	},
	urls: [
		'https://github.com/jsdelivr/globalping-cli/releases/download/v{version}/globalping_Windows_i386.zip',
		'https://github.com/jsdelivr/globalping-cli/releases/download/v{version}/globalping_Windows_x86_64.zip',
		'https://github.com/jsdelivr/globalping-cli/releases/download/v{version}/globalping_Windows_arm64.zip',
	],
});
