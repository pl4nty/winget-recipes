export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cocojojo5213',
		repo: 'Dev-Janitor',
	},
	urls: [
		'https://github.com/cocojojo5213/Dev-Janitor/releases/download/v{version}/Dev.Janitor_{version}_x64-setup.exe',
	],
});
