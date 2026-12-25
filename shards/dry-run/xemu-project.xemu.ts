export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xemu-project',
		repo: 'xemu',
	},
	urls: [
		'https://github.com/xemu-project/xemu/releases/download/v{version}/xemu-win-x86_64-release.zip',
		'https://github.com/xemu-project/xemu/releases/download/v{version}/xemu-win-aarch64-release.zip',
	],
});
