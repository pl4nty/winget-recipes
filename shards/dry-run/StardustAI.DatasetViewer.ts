export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stardustai',
		repo: 'dataset-viewer',
	},
	urls: [
		'https://github.com/stardustai/dataset-viewer/releases/download/v{version}/DatasetViewer_{version}_x64-setup.exe',
		'https://github.com/stardustai/dataset-viewer/releases/download/v{version}/DatasetViewer_{version}_x64_en-US.msi',
	],
});
