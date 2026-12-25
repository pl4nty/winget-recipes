export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tealdeer-rs',
		repo: 'tealdeer',
	},
	urls: [
		'https://github.com/tealdeer-rs/tealdeer/releases/download/v{version}/tealdeer-windows-x86_64-msvc.exe',
	],
});
