export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xenforo-ltd',
		repo: 'cli',
	},
	urls: [
		'https://github.com/xenforo-ltd/cli/releases/download/v{version}/xf_windows_amd64.zip',
	],
});
