export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PatrickMatthiesen',
		repo: 'oh-my-dot',
	},
	urls: [
		'https://github.com/PatrickMatthiesen/oh-my-dot/releases/download/v{version}/oh-my-dot_windows_x86_64.zip',
		'https://github.com/PatrickMatthiesen/oh-my-dot/releases/download/v{version}/oh-my-dot_windows_arm64.zip',
	],
});
