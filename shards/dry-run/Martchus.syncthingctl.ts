export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Martchus',
		repo: 'syncthingtray',
	},
	urls: [
		'https://github.com/Martchus/syncthingtray/releases/download/v{version}/syncthingctl-qt5-{version}-i686-w64-mingw32.exe.zip',
		'https://github.com/Martchus/syncthingtray/releases/download/v{version}/syncthingctl-{version}-x86_64-w64-mingw32.exe.zip',
	],
});
