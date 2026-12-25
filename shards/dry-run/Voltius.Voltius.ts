export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VoltiusApp',
		repo: 'voltius',
	},
	urls: [
		'https://github.com/VoltiusApp/voltius/releases/download/v{version}/Voltius_{version}_x64-setup.exe',
		'https://github.com/VoltiusApp/voltius/releases/download/v{version}/Voltius_{version}_arm64-setup.exe',
	],
});
