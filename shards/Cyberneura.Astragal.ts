export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyberneura',
		repo: 'astragal',
	},
	urls: [
		'https://github.com/cyberneura/astragal/releases/download/v{version}/Astragal_{version}_x64-setup.exe',
	],
});
