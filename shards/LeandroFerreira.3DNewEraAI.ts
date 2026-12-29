export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '3dneweraai',
		repo: '3d-new-era-ai',
	},
	urls: [
		'https://github.com/3dneweraai/3d-new-era-ai/releases/download/v{version}/newera-windows-x64.zip',
	],
});
