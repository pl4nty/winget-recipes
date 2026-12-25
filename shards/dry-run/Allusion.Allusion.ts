export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'allusion-app',
		repo: 'Allusion',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/allusion-app/Allusion/releases/download/v{version}/Allusion-Setup-{version}.exe',
	],
});
