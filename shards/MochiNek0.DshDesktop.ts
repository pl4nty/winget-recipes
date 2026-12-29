export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MochiNek0',
		repo: 'dsh-desktop',
	},
	urls: [
		'https://github.com/MochiNek0/dsh-desktop/releases/download/v{version}/dsh-desktop_{version}_x64-setup.exe',
	],
});
