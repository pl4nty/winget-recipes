export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KROU4',
		repo: 'PS5CameraDriver',
	},
	urls: [
		'https://github.com/KROU4/PS5CameraDriver/releases/download/v{version}/PS5CameraDriver.msi',
		'https://github.com/KROU4/PS5CameraDriver/releases/download/v{version}/PS5CameraDriver-ru.msi',
	],
});
