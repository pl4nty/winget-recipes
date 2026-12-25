export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radiantly',
		repo: 'Invisiwind',
	},
	urls: [
		'https://github.com/radiantly/Invisiwind/releases/download/v{version}/InvisiwindInstaller.exe',
	],
});
