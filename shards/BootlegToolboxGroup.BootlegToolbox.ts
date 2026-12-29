export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bootleg-toolbox-group',
		repo: 'bootleg-toolbox',
	},
	urls: [
		'https://github.com/bootleg-toolbox-group/bootleg-toolbox/releases/download/v{version}/bootleg-toolbox-windows-x86_64.exe',
	],
});
