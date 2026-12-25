export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kisChang',
		repo: 'ZenSSH',
	},
	urls: [
		'https://github.com/kisChang/ZenSSH/releases/download/v{version}/ZenSSH_{version}_windows_x64_setup.exe',
		'https://github.com/kisChang/ZenSSH/releases/download/v{version}/ZenSSH_{version}_windows_x64.msi',
	],
});
