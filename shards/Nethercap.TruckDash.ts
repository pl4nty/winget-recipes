export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nethercap',
		repo: 'truck-companion',
	},
	urls: [
		'https://github.com/Nethercap/truck-companion/releases/download/{github.rawTag}/TruckDash-windows.zip',
	],
});
