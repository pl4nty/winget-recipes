export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evgeniymamonov1988z-creator',
		repo: 'kadrik',
	},
	urls: [
		'https://github.com/evgeniymamonov1988z-creator/kadrik/releases/download/v{version}/Ustanovka.Demo.Kadrik.exe',
	],
});
