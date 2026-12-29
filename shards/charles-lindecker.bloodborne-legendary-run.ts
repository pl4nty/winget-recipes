export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LINDECKER-Charles',
		repo: 'Bloodborne-Legendary-Run-public',
	},
	urls: [
		'https://github.com/LINDECKER-Charles/Bloodborne-Legendary-Run-public/releases/download/v{version}/Bloodborne-Legendary-Run-{version}-windows-setup.exe',
	],
});
