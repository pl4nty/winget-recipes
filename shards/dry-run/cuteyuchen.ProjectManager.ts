export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cuteyuchen',
		repo: 'project-manager',
	},
	urls: [
		'https://github.com/cuteyuchen/project-manager/releases/download/v{version}/Project.Manager_{version}_x64-setup.exe',
	],
});
