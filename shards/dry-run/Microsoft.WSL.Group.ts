export default {
	'Microsoft.WSL': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'microsoft',
			repo: 'WSL',
		},
		urls: [
			'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.x64.msi',
			'https://github.com/microsoft/WSL/releases/download/{version}/Microsoft.WSL_{version}.0_x64_ARM64.msixbundle',
			'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.arm64.msi',
		],
	}),
	'Microsoft.WSL.PreRelease': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'microsoft',
			repo: 'WSL',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.x64.msi',
			'https://github.com/microsoft/WSL/releases/download/{version}/wsl.{version}.0.arm64.msi',
		],
	}),
};
