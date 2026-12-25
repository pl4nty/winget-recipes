export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mono',
		repo: 'gtk-sharp',
	},
	urls: ['https://github.com/mono/gtk-sharp/releases/download/{version}/gtk-sharp-{version}.msi'],
});
