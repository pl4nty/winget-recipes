export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sammy949',
		repo: 'glance',
	},
	urls: [
		'https://github.com/Sammy949/glance/releases/download/v{version}/glance_{version}_x64-setup.exe',
	],
});
