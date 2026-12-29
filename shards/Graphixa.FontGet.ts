export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Graphixa',
		repo: 'FontGet',
	},
	urls: [
		'https://github.com/Graphixa/FontGet/releases/download/v{version}/fontget_{version}_windows_arm64.zip',
		'https://github.com/Graphixa/FontGet/releases/download/v{version}/fontget_{version}_windows_amd64.zip',
	],
});
