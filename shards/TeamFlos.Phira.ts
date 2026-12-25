export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TeamFlos',
		repo: 'phira',
	},
	urls: [
		'https://github.com/TeamFlos/phira/releases/download/v{version}/Phira-windows-x86_64-v{version}.zip',
		'https://github.com/TeamFlos/phira/releases/download/v{version}/Phira-windows-aarch64-v{version}.zip',
	],
});
