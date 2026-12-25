export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://meshcommander.com/',
		regex: /Releases\/MeshCommander-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://meshcommander.com/Releases/MeshCommander-{version}.msi'],
});
