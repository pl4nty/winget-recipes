export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'omnimistic',
		repo: 'pain',
	},
	urls: ['https://github.com/omnimistic/pain/releases/download/v{version}/pain.exe'],
});
