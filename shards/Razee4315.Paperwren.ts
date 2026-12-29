export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Razee4315',
		repo: 'Paperwren',
	},
	urls: [
		'https://github.com/Razee4315/Paperwren/releases/download/v{version}/Paperwren_{version}_x64-setup.exe',
	],
});
