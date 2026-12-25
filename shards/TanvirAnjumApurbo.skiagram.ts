export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TanvirAnjumApurbo',
		repo: 'skiagram',
	},
	urls: [
		'https://github.com/TanvirAnjumApurbo/skiagram/releases/download/v{version}/skiagram-x86_64-pc-windows-msvc.zip',
	],
});
