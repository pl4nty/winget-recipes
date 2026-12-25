export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devlint',
		repo: 'GitWand',
	},
	urls: [
		'https://github.com/devlint/GitWand/releases/download/v{version}/GitWand_{version}_x64_en-US.msi',
	],
});
