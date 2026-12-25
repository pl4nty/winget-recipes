export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PhotoFlare',
		repo: 'photoflare',
	},
	urls: [
		'https://github.com/PhotoFlare/photoflare/releases/download/v{version}/photoflare_{version}_amd64.msi',
	],
});
