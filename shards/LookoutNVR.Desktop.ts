export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LookoutNVR',
		repo: 'downloads',
	},
	urls: [
		'https://github.com/LookoutNVR/downloads/releases/download/v{version}/LookoutNVR-Desktop-{version}-x64.exe',
	],
});
