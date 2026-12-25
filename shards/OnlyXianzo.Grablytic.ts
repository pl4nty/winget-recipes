export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OnlyXianzo',
		repo: 'Grablytic',
	},
	urls: [
		'https://github.com/OnlyXianzo/Grablytic/releases/download/v{version}/grablytic-windows-x64.zip',
	],
});
