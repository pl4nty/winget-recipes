export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'topiary',
		repo: 'topiary',
	},
	urls: [
		'https://github.com/topiary/topiary/releases/download/v{version}/topiary-cli-x86_64-pc-windows-msvc.zip',
	],
});
