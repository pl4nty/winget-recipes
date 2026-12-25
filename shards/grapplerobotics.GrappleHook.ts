export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GrappleRobotics',
		repo: 'GrappleHook',
	},
	urls: [
		'https://github.com/GrappleRobotics/GrappleHook/releases/download/{github.rawTag}/GrappleHook_{version}_x64-setup.exe',
		'https://github.com/GrappleRobotics/GrappleHook/releases/download/{github.rawTag}/GrappleHook_{version}_x64_en-US.msi',
	],
});
