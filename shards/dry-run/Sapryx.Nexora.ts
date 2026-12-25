export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sapryx',
		repo: 'Nexora',
	},
	urls: ['https://github.com/Sapryx/Nexora/releases/download/{version}/Nexora-win-x64.zip'],
});
