export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xxnuo',
		repo: 'open-coreui',
	},
	urls: [
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/Open.CoreUI.Desktop_{version}_x64-setup.exe',
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/Open.CoreUI.Desktop_{version}_x64_en-US.msi',
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/Open.CoreUI.Desktop_{version}_arm64-setup.exe',
		'https://github.com/xxnuo/open-coreui/releases/download/v{version}/Open.CoreUI.Desktop_{version}_arm64_en-US.msi',
	],
});
