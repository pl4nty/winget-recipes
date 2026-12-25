export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'riyasy',
		repo: 'FlyPhotos',
	},
	urls: [
		'https://github.com/riyasy/FlyPhotos/releases/download/v{version}/FlyPhotosInstaller_{version}_x64.msi',
		'https://github.com/riyasy/FlyPhotos/releases/download/v{version}/FlyPhotosInstaller_{version}_ARM64.msi',
	],
});
