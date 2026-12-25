export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'liseami',
		repo: 'DeepRant',
	},
	urls: [
		'https://github.com/liseami/DeepRant/releases/download/v{version}/DeepRant-{version}-windows-x86_64-setup.exe',
	],
});
