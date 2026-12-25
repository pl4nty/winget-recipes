export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'raphamorim',
		repo: 'rio',
	},
	urls: [
		'https://github.com/raphamorim/rio/releases/download/v{version}/Rio-installer-x86_64.msi',
		'https://github.com/raphamorim/rio/releases/download/v{version}/Rio-installer-aarch64.msi',
	],
});
