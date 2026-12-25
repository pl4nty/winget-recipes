export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'G-POPLO',
		repo: 'unreal-GUI',
	},
	urls: ['https://github.com/G-POPLO/unreal-GUI/releases/download/{version}/unreal-gui_setup.exe'],
});
