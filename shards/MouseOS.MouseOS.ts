export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MathisZerbib',
		repo: 'mouseos',
	},
	urls: [
		'https://github.com/MathisZerbib/mouseos/releases/download/v{version}/MouseOS-{version}.msi',
	],
});
