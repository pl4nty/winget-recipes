export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vantoan1511',
		repo: 'orbit',
	},
	urls: [
		'https://github.com/vantoan1511/orbit/releases/download/v{version}/Orbit_{version}_x64-setup.exe',
	],
});
