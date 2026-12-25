export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wmahfoudh',
		repo: 'oryx',
	},
	urls: [
		'https://github.com/wmahfoudh/oryx/releases/download/v{version}/oryx-{version}-windows-x86_64.msi',
	],
});
