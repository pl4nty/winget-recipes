export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wm94i',
		repo: 'Work-Review',
	},
	urls: [
		'https://github.com/wm94i/Work-Review/releases/download/v{version}/Work_Review_{version}_x64-setup.exe',
	],
});
