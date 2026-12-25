export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tritant',
		repo: 'MiniMediaEdit',
	},
	urls: [
		'https://github.com/tritant/MiniMediaEdit/releases/download/{version}/MiniMediaEdit-{version}-setup.exe',
	],
});
