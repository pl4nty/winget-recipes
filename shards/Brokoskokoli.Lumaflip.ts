export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'brokoskokoli',
		repo: 'lumaflip',
	},
	urls: [
		'https://github.com/brokoskokoli/lumaflip/releases/download/v{version}/Lumaflip-{version}-windows-x64-setup.exe',
	],
});
