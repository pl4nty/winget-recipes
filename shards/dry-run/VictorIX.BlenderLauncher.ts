export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Victor-IX',
		repo: 'Blender-Launcher-V2',
	},
	urls: [
		'https://github.com/Victor-IX/Blender-Launcher-V2/releases/download/v{version}/Blender_Launcher_v{version}_Windows_x64.zip',
	],
});
