export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lukr54',
		repo: 'cram',
	},
	urls: [
		'https://github.com/lukr54/cram/releases/download/v{version}/cram-v{version}-x86_64-pc-windows-gnu.zip',
	],
});
