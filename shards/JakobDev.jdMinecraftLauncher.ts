export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'jdminecraftlauncher',
		file: 'jdMinecraftLauncher-{version}-WindowsInstaller.exe',
	},
	urls: [
		'https://sourceforge.net/projects/jdminecraftlauncher/files/{version}/jdMinecraftLauncher-{version}-WindowsInstaller.exe/download',
		'https://sourceforge.net/projects/jdminecraftlauncher/files/{version}/jdMinecraftLauncher-{version}-WindowsInstaller.exe/download',
	],
});
