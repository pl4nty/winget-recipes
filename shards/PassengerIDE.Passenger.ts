export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zaneris',
		repo: 'passenger',
	},
	urls: [
		'https://github.com/Zaneris/passenger/releases/download/v{version}/Passenger-windows-x64.exe',
		'https://github.com/Zaneris/passenger/releases/download/v{version}/Passenger-windows-arm64.exe',
	],
});
