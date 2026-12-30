export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zplflow',
		repo: 'zplflow-cli',
	},
	urls: [
		'https://github.com/zplflow/zplflow-cli/releases/download/v{version}/zplflow_windows_amd64.zip',
		'https://github.com/zplflow/zplflow-cli/releases/download/v{version}/zplflow_windows_arm64.zip',
	],
});
