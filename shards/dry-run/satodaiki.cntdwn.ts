export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'satodaiki',
		repo: 'cntdwn',
	},
	urls: [
		'https://github.com/satodaiki/cntdwn/releases/download/v{version}/cntdwn_Windows_i386.zip',
		'https://github.com/satodaiki/cntdwn/releases/download/v{version}/cntdwn_Windows_x86_64.zip',
		'https://github.com/satodaiki/cntdwn/releases/download/v{version}/cntdwn_Windows_arm64.zip',
	],
});
