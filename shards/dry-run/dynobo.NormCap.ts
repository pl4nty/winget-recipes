export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dynobo',
		repo: 'normcap',
	},
	urls: [
		'https://github.com/dynobo/normcap/releases/download/v{version}/NormCap-{version}-x86_64-Windows.msi',
	],
});
