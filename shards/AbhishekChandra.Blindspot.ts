export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abhichandra21',
		repo: 'Blindspot-Windows',
	},
	urls: [
		'https://github.com/abhichandra21/Blindspot-Windows/releases/download/v{version}/Blindspot-win-x64.msi',
		'https://github.com/abhichandra21/Blindspot-Windows/releases/download/v{version}/Blindspot-win-arm64.msi',
	],
});
