export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OCSInventory-NG',
		repo: 'WindowsAgent',
	},
	urls: [
		'https://github.com/OCSInventory-NG/WindowsAgent/releases/download/{version}/OCS-Windows-Agent-{version}_x86.zip',
		'https://github.com/OCSInventory-NG/WindowsAgent/releases/download/{version}/OCS-Windows-Agent-{version}_x64.zip',
	],
});
