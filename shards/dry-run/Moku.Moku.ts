export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moku-project',
		repo: 'Moku',
	},
	urls: [
		'https://github.com/moku-project/Moku/releases/download/v{version}/Moku_{version}_x64-setup.exe',
	],
});
