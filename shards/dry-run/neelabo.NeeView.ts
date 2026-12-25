export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'neelabo',
		repo: 'NeeView',
	},
	urls: ['https://github.com/neelabo/NeeView/releases/download/{version}/NeeView{version}.msi'],
});
