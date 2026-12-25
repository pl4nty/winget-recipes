export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'szv',
		repo: 'git-shadowtree',
	},
	urls: [
		'https://github.com/szv/git-shadowtree/releases/download/v{version}/git-shadowtree-{version}-win-x64.zip',
	],
});
