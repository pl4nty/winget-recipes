export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jbm-home',
		repo: 'rustle3d',
	},
	urls: [
		'https://github.com/jbm-home/rustle3d/releases/download/v{version}/Rustle3D-{version}-windows-x64-setup.exe',
	],
});
