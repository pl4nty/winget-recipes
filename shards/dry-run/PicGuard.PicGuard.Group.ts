function picGuard(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'picguard',
			repo: 'picguard',
		},
		urls: [
			`https://github.com/picguard/picguard/releases/download/v{version}/picguard${file}-{version}-windows-x64-en-US.msi`,
			`https://github.com/picguard/picguard/releases/download/v{version}/picguard${file}-{version}-windows-arm64-en-US.msi`,
			`https://github.com/picguard/picguard/releases/download/v{version}/picguard${file}-{version}-windows-x64-zh-CN.msi`,
			`https://github.com/picguard/picguard/releases/download/v{version}/picguard${file}-{version}-windows-arm64-zh-CN.msi`,
		],
	});
}

export default {
	'PicGuard.PicGuard': picGuard(''),
	'PicGuard.PicGuard.Pro': picGuard('-pro'),
};
