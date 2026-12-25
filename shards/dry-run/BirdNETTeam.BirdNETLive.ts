export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'birdnet-team',
		repo: 'birdnet-live-app',
	},
	urls: [
		'https://github.com/birdnet-team/birdnet-live-app/releases/download/v{version}/BirdNET_Live_v{version}_windows_x64_setup.exe',
	],
});
