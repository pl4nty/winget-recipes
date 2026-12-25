export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sensslen',
		repo: 'Cgf.CameraControl.Net',
	},
	urls: [
		'https://github.com/sensslen/Cgf.CameraControl.Net/releases/download/v{version}/CameraControl-{version}-win-x64-setup.exe',
		'https://github.com/sensslen/Cgf.CameraControl.Net/releases/download/v{version}/CameraControl-{version}-win-arm64-setup.exe',
	],
});
