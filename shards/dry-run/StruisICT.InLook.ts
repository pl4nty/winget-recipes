export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StruisICT',
		repo: 'InLook',
	},
	urls: [
		'https://github.com/StruisICT/InLook/releases/download/v{version}/inlook-{version}-x86_64.msi',
	],
});
