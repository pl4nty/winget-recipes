export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YaSuenag',
		repo: 'hvcp',
	},
	urls: ['https://github.com/YaSuenag/hvcp/releases/download/v{version}/hvcp-{version}.msi'],
});
