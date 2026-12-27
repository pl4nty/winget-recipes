export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notepad-plus-plus',
		repo: 'notepad-plus-plus',
	},
	urls: [
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.Installer.x64.exe',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.Installer.exe',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.Installer.arm64.exe',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.Installer.x64.msi',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.portable.zip',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.portable.x64.zip',
		'https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v{version}/npp.{version}.portable.arm64.zip',
	],
});
