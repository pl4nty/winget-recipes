export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'junegunn',
		repo: 'fzf',
	},
	urls: [
		'https://github.com/junegunn/fzf/releases/download/v{version}/fzf-{version}-windows_amd64.zip',
		'https://github.com/junegunn/fzf/releases/download/v{version}/fzf-{version}-windows_arm64.zip',
		'https://github.com/junegunn/fzf/releases/download/v{version}/fzf-{version}-windows_amd64.msi',
		'https://github.com/junegunn/fzf/releases/download/v{version}/fzf-{version}-windows_arm64.msi',
	],
});
