export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psheep303',
		repo: 'osheep',
	},
	urls: [
		'https://github.com/psheep303/osheep/releases/download/v{version}/Osheep_{version}_x64-setup.exe',
	],
});
