export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martpie',
		repo: 'museeks',
	},
	urls: [
		'https://github.com/martpie/museeks/releases/download/{version}/Museeks_{version}_x64-setup.exe',
		'https://github.com/martpie/museeks/releases/download/{version}/Museeks_{version}_arm64-setup.exe',
	],
});
