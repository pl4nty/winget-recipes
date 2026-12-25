export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'subhra74',
		repo: 'xdm',
	},
	urls: [
		'https://github.com/subhra74/xdm/releases/download/v{version}/xdm-{version}-x64.msi',
		'https://github.com/subhra74/xdm/releases/download/v{version}/xdm-{version}-arm64.msi',
	],
});
