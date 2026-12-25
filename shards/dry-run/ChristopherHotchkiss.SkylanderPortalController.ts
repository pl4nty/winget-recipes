export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chotchki',
		repo: 'skylander-portal-controller',
	},
	urls: [
		'https://github.com/chotchki/skylander-portal-controller/releases/download/v{version}/skylander-portal-controller-{version}-windows-x86_64.msi',
	],
});
