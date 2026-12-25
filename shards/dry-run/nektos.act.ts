export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nektos',
		repo: 'act',
	},
	urls: [
		'https://github.com/nektos/act/releases/download/v{version}/act_Windows_i386.zip',
		'https://github.com/nektos/act/releases/download/v{version}/act_Windows_x86_64.zip',
		'https://github.com/nektos/act/releases/download/v{version}/act_Windows_arm64.zip',
	],
});
