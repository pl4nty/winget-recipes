export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'k-affan-th',
		repo: 'RightType',
	},
	urls: [
		'https://github.com/k-affan-th/RightType/releases/download/v{version}/RightType-{version}-setup.exe',
		'https://github.com/k-affan-th/RightType/releases/download/v{version}/RightType-{version}-arm64-setup.exe',
	],
});
