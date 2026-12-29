export default {
	'WiXToolset.WiXAdditionalTools': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'wixtoolset',
			repo: 'wix',
		},
		urls: ['https://github.com/wixtoolset/wix/releases/download/v{version}/WixAdditionalTools.exe'],
	}),
	'WiXToolset.WiXCLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'wixtoolset',
			repo: 'wix',
		},
		version: '{version}.0',
		urls: ['https://github.com/wixtoolset/wix/releases/download/{github.rawTag}/wix-cli-x64.msi'],
	}),
};
