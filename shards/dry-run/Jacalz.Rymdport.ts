export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jacalz',
		repo: 'rymdport',
	},
	urls: [
		'https://github.com/Jacalz/rymdport/releases/download/v{version}/rymdport-v{version}-windows-x86_64.zip',
	],
});
