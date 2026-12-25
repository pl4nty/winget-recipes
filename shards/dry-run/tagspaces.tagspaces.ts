export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tagspaces',
		repo: 'tagspaces',
	},
	urls: [
		'https://github.com/tagspaces/tagspaces/releases/download/v{version}/tagspaces-win-x64-{version}.exe',
	],
});
