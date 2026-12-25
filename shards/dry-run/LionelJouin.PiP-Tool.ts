export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LionelJouin',
		repo: 'PiP-Tool',
	},
	urls: ['https://github.com/LionelJouin/PiP-Tool/releases/download/{version}/PiP-Tool.msi'],
});
