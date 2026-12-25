export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pmqueiroz',
		repo: 'nova',
	},
	urls: [
		'https://github.com/pmqueiroz/nova/releases/download/v{version}/nova_{version}_x64-setup.exe',
	],
});
