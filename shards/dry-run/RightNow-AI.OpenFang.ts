export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RightNow-AI',
		repo: 'openfang',
	},
	urls: [
		'https://github.com/RightNow-AI/openfang/releases/download/v{version}/openfang-x86_64-pc-windows-msvc.zip',
		'https://github.com/RightNow-AI/openfang/releases/download/v{version}/openfang-aarch64-pc-windows-msvc.zip',
	],
});
