export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FedoraQt',
		repo: 'MediaWriter',
	},
	urls: [
		'https://github.com/FedoraQt/MediaWriter/releases/download/{version}/FedoraMediaWriter-win64-{version}.exe',
	],
});
