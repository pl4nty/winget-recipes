export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'The-Running-Dev',
		repo: 'SubZeroDev.HotCorners.Releases',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/The-Running-Dev/SubZeroDev.HotCorners.Releases/releases/download/v{version}/SubZeroDev.HotCorners-{version}-win-preview.msi',
	],
});
