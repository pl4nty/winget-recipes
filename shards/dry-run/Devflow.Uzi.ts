export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devflowinc',
		repo: 'uzi',
	},
	urls: ['https://github.com/devflowinc/uzi/releases/download/v{version}/uzi_Windows_x86_64.zip'],
});
