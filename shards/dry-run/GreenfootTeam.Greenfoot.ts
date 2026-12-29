export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'k-pet-group',
		repo: 'BlueJ-Greenfoot',
		method: 'api-sort',
		tagRegex: /^GREENFOOT-RELEASE-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/k-pet-group/BlueJ-Greenfoot/releases/download/{github.rawTag}/Greenfoot-windows-{version}.msi',
	],
});
