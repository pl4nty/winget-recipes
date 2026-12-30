export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ManveerAnand',
		repo: 'pingleam',
	},
	urls: [
		'https://github.com/ManveerAnand/pingleam/releases/download/v{version}/PinGleam_{version}_x64-setup.exe',
	],
});
