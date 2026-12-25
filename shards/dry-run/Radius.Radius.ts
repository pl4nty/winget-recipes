export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'radius-project',
		repo: 'radius',
	},
	urls: [
		'https://github.com/radius-project/radius/releases/download/v{version}/rad_windows_amd64.exe',
	],
});
