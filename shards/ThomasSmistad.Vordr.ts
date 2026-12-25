export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xxtsxx',
		repo: 'Vordr',
	},
	urls: ['https://github.com/xxtsxx/Vordr/releases/download/v{version}/vordr-{version}.msi'],
});
