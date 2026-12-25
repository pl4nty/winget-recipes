export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KinectToVR',
		repo: 'Amethyst-Releases',
	},
	urls: [
		'https://github.com/KinectToVR/Amethyst-Releases/releases/download/{github.rawTag}/Amethyst_{version}_x64_Unpackaged.zip',
	],
});
