export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'panda3d',
		repo: 'panda3d',
	},
	urls: [
		'https://www.panda3d.org/download/panda3d-{version}/Panda3D-SDK-{version}.exe',
		'https://www.panda3d.org/download/panda3d-{version}/Panda3D-SDK-{version}-x64.exe',
	],
});
