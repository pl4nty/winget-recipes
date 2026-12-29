export default {
	'xxnuo.OpenCoreUI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'xxnuo',
			repo: 'open-coreui',
		},
		urls: [
			'https://github.com/xxnuo/open-coreui/releases/download/v{version}/open-coreui-{version}-x86_64-pc-windows-msvc.exe',
			'https://github.com/xxnuo/open-coreui/releases/download/v{version}/open-coreui-{version}-aarch64-pc-windows-msvc.exe',
		],
	}),
	'xxnuo.OpenCoreUI.Desktop': defineShard({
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
	}),
};
