export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VWS-Python',
		repo: 'vws-cli',
	},
	urls: [
		'https://github.com/VWS-Python/vws-cli/releases/download/{version}/vuforia-cloud-reco-windows.exe',
	],
});
