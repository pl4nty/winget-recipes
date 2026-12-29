export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AmoghxAnubis',
		repo: 'PILL',
	},
	urls: [
		'https://github.com/AmoghxAnubis/PILL/releases/download/v{version}/PILL_{version}_x64-setup.exe',
	],
});
