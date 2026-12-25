export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qingchencloud',
		repo: 'clawpanel',
	},
	urls: [
		'https://github.com/qingchencloud/clawpanel/releases/download/v{version}/ClawPanel_{version}_x64-setup-full.exe',
		'https://github.com/qingchencloud/clawpanel/releases/download/v{version}/ClawPanel_{version}_x64-full_en-US.msi',
	],
});
