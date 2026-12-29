export default {
	'Microsoft.DSC': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'PowerShell',
			repo: 'DSC',
		},
		urls: [
			'https://github.com/PowerShell/DSC/releases/download/v{version}/DSC-{version}-Win.msixbundle',
			'https://github.com/PowerShell/DSC/releases/download/v{version}/DSC-{version}-x86_64-pc-windows-msvc.zip',
			'https://github.com/PowerShell/DSC/releases/download/v{version}/DSC-{version}-aarch64-pc-windows-msvc.zip',
		],
	}),
	'Microsoft.DSC.Preview': defineShard({
		strategy: 'github-release',
		version: '{version|0-preview.|}',
		github: {
			owner: 'PowerShell',
			repo: 'DSC',
			method: 'api-list',
			kind: 'prerelease',
			assetRegex:
				/^(?:DSC\-\d+\.\d+\.\d+\-preview\.\d+\-Win\.msixbundle|DSC\-\d+\.\d+\.\d+\-preview\.\d+\-aarch64\-pc\-windows\-msvc\.zip|DSC\-\d+\.\d+\.\d+\-preview\.\d+\-x86_64\-pc\-windows\-msvc\.zip)$/i,
			tagRegex: /(?=-preview\.)/,
		},
	}),
};
