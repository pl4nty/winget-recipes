export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QoreDB',
		repo: 'QoreDB',
	},
	urls: [
		'https://github.com/QoreDB/QoreDB/releases/download/v{version}/QoreDB_{version}_x64-setup.exe',
	],
});
