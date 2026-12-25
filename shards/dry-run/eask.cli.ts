export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emacs-eask',
		repo: 'cli',
	},
	urls: [
		'https://github.com/emacs-eask/cli/releases/download/{version}/eask_{version}_win-x64.zip',
		'https://github.com/emacs-eask/cli/releases/download/{version}/eask_{version}_win-arm64.zip',
	],
});
