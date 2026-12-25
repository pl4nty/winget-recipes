export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'noFAYZ',
		repo: 'zuno',
	},
	urls: [
		'https://github.com/noFAYZ/zuno/releases/download/v{version}/Zuno_{version}_x64-setup.exe',
	],
});
