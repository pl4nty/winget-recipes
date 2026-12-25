export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'octobuild',
		repo: 'octobuild',
	},
	urls: [
		'https://github.com/octobuild/octobuild/releases/download/{version}/octobuild-{version}-x86_64.msi',
	],
});
