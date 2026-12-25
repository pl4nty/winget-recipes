export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gitify-app',
		repo: 'gitify',
	},
	urls: [
		'https://github.com/gitify-app/gitify/releases/download/v{version}/Gitify-Setup-{version}.exe',
	],
});
