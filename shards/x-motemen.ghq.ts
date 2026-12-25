export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'x-motemen',
		repo: 'ghq',
	},
	urls: [
		'https://github.com/x-motemen/ghq/releases/download/v{version}/ghq_windows_amd64.zip',
		'https://github.com/x-motemen/ghq/releases/download/v{version}/ghq_windows_arm64.zip',
	],
});
