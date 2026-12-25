export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ahmadhassan806',
		repo: 'RAMView',
	},
	urls: ['https://github.com/Ahmadhassan806/RAMView/releases/download/{github.rawTag}/RAMView.zip'],
});
