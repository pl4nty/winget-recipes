export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'White-NX',
		repo: 'carbonPaper',
	},
	urls: [
		'https://github.com/White-NX/carbonPaper/releases/download/v{version}/carbonpaper_{version}_x64-setup.exe',
	],
});
