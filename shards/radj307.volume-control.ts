export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radj307',
		repo: 'volume-control',
	},
	urls: [
		'https://github.com/radj307/volume-control/releases/download/{version}/VolumeControl-Installer_{version}.exe',
	],
});
