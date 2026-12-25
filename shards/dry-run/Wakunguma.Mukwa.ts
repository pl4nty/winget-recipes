export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mukwa-app',
		repo: 'mukwa',
	},
	urls: ['https://github.com/mukwa-app/mukwa/releases/download/v{version}/Mukwa-x86_64-Setup.exe'],
});
