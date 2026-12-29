export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Team-Augury',
		repo: 'Augry',
	},
	urls: [
		'https://github.com/Team-Augury/Augry/releases/download/v{version}/Augry_{version}_x64-setup.exe',
	],
});
